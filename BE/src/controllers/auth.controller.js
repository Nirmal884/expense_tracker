exports.signup = async (req, res) => {
  const { name, email } = req.boady;

  if (!email || !name) {
    return res.status(400).json({
      status: false,
      message: "Provide the name and email.",
    });
  }

  if (email.includes("fail")) {
    return res.status(409).json({
      success: false,
      message: "User with this email already exists.",
    });
  }

  const mockUserId = Math.floor(Math.random() * 1000) + 1;

  return res.status(201).json({
    success: true,
    message: "User registered successfully!",
    user: { id: mockUserId, email, name },
    token: `mock-token-for-user-${mockUserId}`,
  });
};
