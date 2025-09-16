const validateDrug = (req, res, next) => {
  // Middleware dùng để xác thực dữ liệu nhập cho thông tin thuốc
  const { name, dosage, card, pack, perDay } = req.body;
  const errors = [];

  // Xác minh tên thuốc: cần có độ dài vượt quá 5 ký tự
  if (!name || name.length <= 5) {
    errors.push("Name must be longer than 5 characters");
  }

  // Xác minh liều dùng: cần tuân theo mẫu XX-morning,XX-afternoon,XX-night với X là số
  const dosageRegex = /^\d{2}-morning,\d{2}-afternoon,\d{2}-night$/;
  if (!dosage || !dosageRegex.test(dosage)) {
    errors.push(
      "Dosage must follow the format: XX-morning,XX-afternoon,XX-night where X is digit"
    );
  }

  // Xác minh mã thẻ: cần lớn hơn 1000
  if (!card || card <= 1000) {
    errors.push("Card must be more than 1000");
  }

  // Xác minh số lượng gói: cần lớn hơn 0
  if (!pack || pack <= 0) {
    errors.push("Pack must be more than 0");
  }

  // Xác minh số viên mỗi ngày: cần lớn hơn 0 và nhỏ hơn 90
  if (!perDay || perDay <= 0 || perDay >= 90) {
    errors.push("PerDay must be more than 0 and less than 90");
  }

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  next();
};

module.exports = validateDrug;
