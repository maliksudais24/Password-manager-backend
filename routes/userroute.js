import {Router} from "express"
import { Signupuser , loginuser ,logoutuser , changepassword, getcurrentuser,updateinformation, refreshaccesstoken, sendResetCode, resetPassword } from "../controllers/usercontroller.js"
import { verifyjwt } from "../middlewares/auth.js"

const router = Router()

router.route("/Singup").post(Signupuser)
router.route("/login").post(loginuser)
router.route("/logout").post(verifyjwt,logoutuser)
router.route("/ChangePassword").post(verifyjwt,changepassword)
router.route("/UpdateInformation").post(verifyjwt,updateinformation)
router.route("/CurrentUser").get(verifyjwt,getcurrentuser)
router.route("/sendResetCode").post(sendResetCode)
router.route("/resetPassword").post(resetPassword)

export default router
