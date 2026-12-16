// The tray icon and the app menu (nova.js buildTray / appMenu): the same items in the same order,
// shown by a click on the tray icon and by a right-click on the island.
use windows::{
    core::HSTRING,
    Win32::{
        Foundation::{HINSTANCE, HWND, LPARAM, POINT, WPARAM},
        System::LibraryLoader::GetModuleHandleW,
        UI::{Shell::*, WindowsAndMessaging::*},
    },
};

pub const WM_TRAY: u32 = WM_APP + 2;
pub const ID_SHOW: u32 = 1;
pub const ID_VERTICAL: u32 = 2;
pub const ID_RESET: u32 = 3;
pub const ID_STARTUP: u32 = 4;
pub const ID_TOGGLE: u32 = 5;
pub const ID_SETTINGS: u32 = 6;
pub const ID_QUIT: u32 = 7;
// Noorliummi Island: the lesson the island is playing
pub const ID_LESSON_TOGGLE: u32 = 8;
pub const ID_LESSON_STOP: u32 = 9;
pub const ID_LESSONS: u32 = 10;
pub const ID_UPDATE: u32 = 11;

/// Adds the tray icon (icon file from the embedded app icon), tooltip "Noorliummi Island".
pub fn add(hwnd: HWND) {
    let path = std::env::temp_dir().join("nova-island-tray.ico");
    if let Some((bytes, _)) = nova_web_assets_icon() {
        let _ = std::fs::write(&path, bytes);
    }
    unsafe {
        let icon = LoadImageW(None, &HSTRING::from(path.to_string_lossy().as_ref()), IMAGE_ICON, 16, 16, LR_LOADFROMFILE).map(|h| HICON(h.0)).ok();
        let mut nid = NOTIFYICONDATAW { cbSize: std::mem::size_of::<NOTIFYICONDATAW>() as u32, hWnd: hwnd, uID: 1, uFlags: NIF_MESSAGE | NIF_ICON | NIF_TIP, uCallbackMessage: WM_TRAY, ..Default::default() };
        if let Some(i) = icon {
            nid.hIcon = i;
        }
        let tip: Vec<u16> = "نور لأمي Noorliummi Island: اضغط للإظهار (Ctrl+Alt+I)".encode_utf16().collect();
        nid.szTip[..tip.len()].copy_from_slice(&tip);
        let _ = Shell_NotifyIconW(NIM_ADD, &nid);
    }
}

fn nova_web_assets_icon() -> Option<(&'static [u8], &'static str)> {
    nova_web::asset("build/icon.ico")
}

pub fn remove(hwnd: HWND) {
    unsafe {
        let nid = NOTIFYICONDATAW { cbSize: std::mem::size_of::<NOTIFYICONDATAW>() as u32, hWnd: hwnd, uID: 1, ..Default::default() };
        let _ = Shell_NotifyIconW(NIM_DELETE, &nid);
    }
}

pub struct MenuState {
    pub shown: bool,
    pub vertical: bool,
    pub startup: Option<bool>, // None: the Store version (Windows manages startup)
    /// Noorliummi Island: the lesson being played (its title, playing or paused)
    pub lesson: Option<(String, bool)>,
    /// Noorliummi Island: the menu in Arabic (Settings › language), English otherwise
    pub arabic: bool,
}

/// Shows the app menu at the cursor; returns the chosen item's id (0: none).
extern "system" fn owner_proc(h: HWND, m: u32, w: WPARAM, l: LPARAM) -> windows::Win32::Foundation::LRESULT {
    unsafe { DefWindowProcW(h, m, w, l) }
}

/// The menu's owner: a hidden window that may come to the front. The island never takes focus, and
/// a menu whose owner isn't in front doesn't close when you click elsewhere.
fn owner() -> HWND {
    thread_local! { static OWNER: std::cell::Cell<isize> = const { std::cell::Cell::new(0) }; }
    let h = OWNER.with(|o| o.get());
    if h != 0 {
        return HWND(h as *mut _);
    }
    unsafe {
        let inst = GetModuleHandleW(None).unwrap_or_default();
        let cls = WNDCLASSW { lpfnWndProc: Some(owner_proc), hInstance: HINSTANCE(inst.0), lpszClassName: windows::core::w!("NoorliummiIslandMenu"), ..Default::default() };
        RegisterClassW(&cls);
        let h = CreateWindowExW(WS_EX_TOOLWINDOW, windows::core::w!("NoorliummiIslandMenu"), windows::core::w!(""), WS_POPUP, 0, 0, 0, 0, None, None, Some(HINSTANCE(inst.0)), None).unwrap_or_default();
        OWNER.with(|o| o.set(h.0 as isize));
        h
    }
}

fn tr(arabic: bool, en: &'static str, ar: &'static str) -> &'static str {
    if arabic { ar } else { en }
}

pub fn popup(_hwnd: HWND, s: &MenuState) -> u32 {
    let hwnd = owner();
    unsafe {
        let Ok(menu) = CreatePopupMenu() else { return 0 };
        let check = |on: bool| if on { MF_CHECKED } else { MF_UNCHECKED };
        let _ = AppendMenuW(menu, MF_STRING | MF_GRAYED, 0, &HSTRING::from("Noorliummi Island"));
        let _ = AppendMenuW(menu, MF_SEPARATOR, 0, None);
        let _ = AppendMenuW(menu, MF_STRING, ID_LESSONS as usize, &HSTRING::from(tr(s.arabic, "Lessons and the Prophet's biography", "الدروس والسيرة النبوية")));
        let _ = AppendMenuW(menu, MF_SEPARATOR, 0, None);
        if let Some((title, playing)) = &s.lesson {
            let short: String = title.chars().take(48).collect();
            let _ = AppendMenuW(menu, MF_STRING | MF_GRAYED, 0, &HSTRING::from(short));
            let _ = AppendMenuW(menu, MF_STRING, ID_LESSON_TOGGLE as usize, &HSTRING::from(if *playing { tr(s.arabic, "Pause the lesson", "إيقاف الدرس مؤقتًا") } else { tr(s.arabic, "Resume the lesson", "استكمال الدرس") }));
            let _ = AppendMenuW(menu, MF_STRING, ID_LESSON_STOP as usize, &HSTRING::from(tr(s.arabic, "Stop the lesson", "إنهاء الدرس")));
            let _ = AppendMenuW(menu, MF_SEPARATOR, 0, None);
        }
        let _ = AppendMenuW(menu, MF_STRING | check(s.shown), ID_SHOW as usize, &HSTRING::from(tr(s.arabic, "Show island", "إظهار الجزيرة")));
        let _ = AppendMenuW(menu, MF_STRING | check(s.vertical), ID_VERTICAL as usize, &HSTRING::from(tr(s.arabic, "Vertical (dock left / right)", "رأسية (يمين أو يسار الشاشة)")));
        let _ = AppendMenuW(menu, MF_STRING, ID_RESET as usize, &HSTRING::from(tr(s.arabic, "Bring back to the top of the screen", "إرجاعها لأعلى الشاشة")));
        if let Some(on) = s.startup {
            let _ = AppendMenuW(menu, MF_STRING | check(on), ID_STARTUP as usize, &HSTRING::from(tr(s.arabic, "Start with Windows", "التشغيل مع ويندوز")));
        }
        let _ = AppendMenuW(menu, MF_STRING, ID_TOGGLE as usize, &HSTRING::from(tr(s.arabic, "Expand / collapse\tCtrl+Alt+I", "فتح / تصغير\tCtrl+Alt+I")));
        let _ = AppendMenuW(menu, MF_STRING, ID_SETTINGS as usize, &HSTRING::from(tr(s.arabic, "Settings…", "الإعدادات…")));
        let _ = AppendMenuW(menu, MF_STRING, ID_UPDATE as usize, &HSTRING::from(tr(s.arabic, "Check for updates now", "البحث عن تحديث الآن")));
        let _ = AppendMenuW(menu, MF_SEPARATOR, 0, None);
        let _ = AppendMenuW(menu, MF_STRING, ID_QUIT as usize, &HSTRING::from(tr(s.arabic, "Quit", "خروج")));
        let mut p = POINT::default();
        let _ = GetCursorPos(&mut p);
        // the menu closes properly only if its owner is in front while it is open
        let _ = SetForegroundWindow(hwnd);
        let id = TrackPopupMenuEx(menu, (TPM_RETURNCMD | TPM_NONOTIFY | TPM_RIGHTBUTTON).0 | if s.arabic { TPM_LAYOUTRTL.0 } else { 0 }, p.x, p.y, hwnd, None).0 as u32;
        let _ = PostMessageW(Some(hwnd), WM_NULL, WPARAM(0), LPARAM(0));
        let _ = DestroyMenu(menu);
        id
    }
}
