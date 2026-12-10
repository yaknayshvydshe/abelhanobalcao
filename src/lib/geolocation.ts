export type Coordinates = { latitude: number; longitude: number }

export function getCurrentLocation(timeout = 15000): Promise<Coordinates | null> {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    return Promise.resolve(null)
  }

  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      (position) =>
        resolve({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        }),
      () => resolve(null),
      {
        enableHighAccuracy: false,
        timeout,
        maximumAge: 60_000,
      },
    )
  })
}
