//! Noorliummi Island: where the PC is, from Windows' own location service (Wi-Fi positioning, GPS
//! where there is one). IP geolocation alone often names the provider's city, not the user's.
//! None when location is off in Windows, not allowed for desktop apps, or slow to answer.
use windows::{
    Devices::Geolocation::Geolocator,
    Win32::System::Com::{CoInitializeEx, COINIT_MULTITHREADED},
};

/// (latitude, longitude) in degrees.
pub fn device() -> Option<(f64, f64)> {
    unsafe {
        let _ = CoInitializeEx(None, COINIT_MULTITHREADED);
    }
    let finder = Geolocator::new().ok()?;
    let found = crate::media::wait(finder.GetGeopositionAsync(), 8000)?;
    let p = found.Coordinate().ok()?.Point().ok()?.Position().ok()?;
    let ok = p.Latitude.is_finite() && p.Longitude.is_finite() && p.Latitude.abs() <= 90.0 && p.Longitude.abs() <= 180.0 && !(p.Latitude == 0.0 && p.Longitude == 0.0);
    ok.then_some((p.Latitude, p.Longitude))
}
