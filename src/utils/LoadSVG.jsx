// src/utils/LoadSVG.jsx

// Lệnh này sẽ tự động tìm tất cả các file .svg trong thư mục '../assets/'
// và tạo ra một Object Map, ví dụ: { '../assets/add-document.svg': () => import(...) }
const svgModules = import.meta.glob('../assets/*.svg', { eager: true, as: 'url' });

// Hàm chuyển đổi key để loại bỏ đường dẫn
function formatKey(path) {
    // Ví dụ: '../assets/add-document.svg' -> 'add-document'
    return path.replace('../assets/', '').replace('.svg', '');
}

// Tạo Object Map cuối cùng
const SVG_MAP = Object.keys(svgModules).reduce((map, path) => {
    const key = formatKey(path);
    map[key] = svgModules[path];
    return map;
}, {});

/**
 * Tải file SVG từ tên được cung cấp (tên không bao gồm phần mở rộng .svg).
 * @param {string} name - Tên file SVG (ví dụ: 'add-document').
 * @returns {string | null} Đường dẫn (URL) của file SVG.
 */
function LoadSVG(name) {
    // Trả về URL của SVG, hoặc null nếu không tìm thấy
    return SVG_MAP[name] ?? null; 
}

export default LoadSVG;