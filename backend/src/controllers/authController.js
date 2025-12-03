import bcrypt from "bcrypt";
import User from "../models/User.js";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import Session from "../models/Session.js";
import cookieParser from "cookie-parser";



const ACCESS_TOKEN_TTL = "30m";
const REFRESH_TOKEN_TTL = 1000*60*60*24*14;


export const signUp = async (req, res) => {
    try {
        // lay du lieu
        const{username, password, email, firstName, lastName} = req.body;

        // kiem tra cac truong co thieu khong
        if(!username || !password || !email || !firstName || !lastName ){
            return res.status(400).json({
                message: "Khong the thieu username, password, email, firstName, lastName"
            });
        }

        // kiem tra username da ton tai chua
        const checkvar = await User.findOne({username});
        if(checkvar){
            return res.status(409).json({message: "username da ton tai!"});
        }

        // ma hoa password
        const hashPassword = await bcrypt.hash(password, 10);

        // tao user new
         await User.create({
            username,
            hashPassword,
            email,
            displayName: `${firstName} ${lastName}`
         });

        // return
        return res.sendStatus(204);

    } catch (error) {
        console.error("Loi khi signUp", error);
        return res.status(500).json({message: "Loi he thong"});

    }

};


export const signIn = async(req, res) => {
    try {
        //  lay du lieu
        const{username, password} = req.body;

        // kiem tra rong 
        if(!username || !password){
            return res.status(400).json({message: "Thieu username hoac password!"})
        };

        // Lay hassPassword
        const user = await User.findOne({username});

        if(!user){
            return res.status(401).json({message: "Username hoac password khong chinh xac!"})
        };

        // kiem tra password
        const passCorrect = await bcrypt.compare(password, user.hashPassword);

        if(!passCorrect){
            return res.status(401).json({message: "Username hoac password khong chinh xac"})
        };

        // neu mat khau dung, tao JWT 
        const accessToken = jwt.sign({userId: user._id},
             process.env.JWT_SECRET,
             {expiresIn: ACCESS_TOKEN_TTL} );
        
        // tao REFRES TOKEN
        const refreshToken = crypto.randomBytes(64).toString("hex");

        // tao Session moi 
        await Session.create({
            userId: user._id,
            refreshToken,
            expiresAt: new Date(Date.now() + REFRESH_TOKEN_TTL),
            
        })

        // tra refresh token trong cookie

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true,
            secure: true,
            sameSite: true,
            maxAge: REFRESH_TOKEN_TTL,

        });
        // tra access token 
        return res.status(200).json({message: `User ${user.displayName} da logged in!`, accessToken});
    
    } catch (error) {

        // neu that bai
        console.error("Loi khi dang nhap!", error);
        return res.status(500).json({message: "Loi he thong!"})
    }

};

export const signOut = async(req, res) => {
    try {
        // lay refresh token tu cookie
        const token = req.cookie?.refreshToken;

        if(token){
        // xoa refresh token trong session 
            await Session.deleteOne({refreshToken: token});


        // xoa cookie
            res.clearCookie("refreshToken"); 
        }

        return res.sendStatus(204);

    } catch (error) {
        console.error("Loi khi signOut!", error);
        return res.status(500).json({message: "Loi he thong!"});

    }

}