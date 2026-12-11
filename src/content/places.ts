import type { Place } from './types';

/**
 * Places named in the report, positioned by real coordinates (provincial capital for provinces).
 * Province names follow the 2024–25 report, i.e. before the 2025 provincial mergers.
 */
const vn = (id: string, en: string, vi: string, lat: number, lon: number, major = false): Place => ({
  id, name: { en, vi }, country: 'vn', lat, lon, major,
});
const uk = (id: string, en: string, vi: string, lat: number, lon: number, major = false): Place => ({
  id, name: { en, vi }, country: 'uk', lat, lon, major,
});

export const places: Place[] = [
  vn('hanoi', 'Ha Noi', 'Hà Nội', 21.03, 105.85, true),
  vn('hcmc', 'Ho Chi Minh City', 'TP. Hồ Chí Minh', 10.78, 106.7, true),
  vn('danang', 'Da Nang', 'Đà Nẵng', 16.05, 108.2, true),
  vn('hue', 'Hue / Thua Thien Hue', 'Huế / Thừa Thiên Huế', 16.46, 107.59),
  vn('hoian', 'Hoi An', 'Hội An', 15.88, 108.33),
  vn('dalat', 'Da Lat / Lam Dong', 'Đà Lạt / Lâm Đồng', 11.94, 108.44),
  vn('pleiku', 'Pleiku', 'Pleiku', 13.98, 108.0),
  vn('quangngai', 'Quang Ngai', 'Quảng Ngãi', 15.12, 108.8),
  vn('nghean', 'Nghe An', 'Nghệ An', 18.67, 105.69),
  vn('caobang', 'Cao Bang', 'Cao Bằng', 22.67, 106.26),
  vn('langson', 'Lang Son', 'Lạng Sơn', 21.85, 106.76),
  vn('sonla', 'Son La', 'Sơn La', 21.33, 103.91),
  vn('yenbai', 'Yen Bai', 'Yên Bái', 21.72, 104.91),
  vn('tuyenquang', 'Tuyen Quang', 'Tuyên Quang', 21.82, 105.21),
  vn('thainguyen', 'Thai Nguyen', 'Thái Nguyên', 21.59, 105.84),
  vn('bacgiang', 'Bac Giang', 'Bắc Giang', 21.27, 106.19),
  vn('vinhphuc', 'Vinh Phuc', 'Vĩnh Phúc', 21.31, 105.6),
  vn('haiduong', 'Hai Duong', 'Hải Dương', 20.94, 106.33),
  vn('quangninh', 'Quang Ninh', 'Quảng Ninh', 20.95, 107.08),
  vn('cantho', 'Can Tho', 'Cần Thơ', 10.03, 105.77, true),
  vn('angiang', 'An Giang', 'An Giang', 10.39, 105.44),
  vn('dongthap', 'Dong Thap', 'Đồng Tháp', 10.46, 105.63),
  vn('bentre', 'Ben Tre', 'Bến Tre', 10.24, 106.38),
  vn('travinh', 'Tra Vinh', 'Trà Vinh', 9.93, 106.34),
  vn('haugiang', 'Hau Giang', 'Hậu Giang', 9.78, 105.47),
  vn('kiengiang', 'Kien Giang', 'Kiên Giang', 10.01, 105.08),
  vn('soctrang', 'Soc Trang', 'Sóc Trăng', 9.6, 105.97),
  vn('baclieu', 'Bac Lieu', 'Bạc Liêu', 9.29, 105.72),

  uk('glasgow', 'Glasgow', 'Glasgow', 55.86, -4.25, true),
  uk('edinburgh', 'Edinburgh', 'Edinburgh', 55.95, -3.19),
  uk('nireland', 'Northern Ireland', 'Bắc Ireland', 54.6, -5.93),
  uk('liverpool', 'Liverpool', 'Liverpool', 53.41, -2.98),
  uk('sheffield', 'Sheffield', 'Sheffield', 53.38, -1.47),
  uk('birmingham', 'Birmingham', 'Birmingham', 52.48, -1.9),
  uk('london', 'London', 'London', 51.51, -0.13, true),
  uk('portsmouth', 'Portsmouth', 'Portsmouth', 50.82, -1.09),
];

export const placeById = Object.fromEntries(places.map((p) => [p.id, p]));
