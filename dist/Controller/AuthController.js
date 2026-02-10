import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import User from '../modals/User.js';
// Register
export const register = async (req, res) => {
    const { name, email, number, password } = req.body;
    if (!name || !email || !number || !password) {
        return res.status(400).json({ message: 'All fields are required.' });
    }
    const existingUser = await User.findOne({ email });
    if (existingUser) {
        return res.status(409).json({ message: 'Email already exists.' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
        name,
        email,
        number,
        password: hashedPassword,
    });
    res.status(201).json({ message: 'User registered successfully', user });
};
// Login
export const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user)
        return res.status(401).json({ message: 'Invalid email or password.' });
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
        return res.status(401).json({ message: 'Invalid email or password.' });
    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET || '', {
        expiresIn: '1d',
    });
    res.json({ message: 'Login successful', token, user });
};
// Logout
export const logout = (_req, res) => {
    res.json({ message: 'Logout successful' });
};
//# sourceMappingURL=AuthController.js.map