import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { login } from "@/Redux Toolkit/features/Auth/authThunk";
import { Cpu } from "lucide-react";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { replace, useNavigate } from "react-router-dom";
import { toast } from "sonner";

function Login() {
  const [forgotPasswordEmail, setForgotPasswordEmail] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const handleLogin = async (e) => {
    e.preventDefault();
    console.log("login..", formData);

    // ✅ Frontend validation
    if (!formData.email || !formData.password) {
      toast.error("Please fill in both email and password!");
      return;
    }

    try {
      const resultAction = await dispatch(login(formData));

      if (login.fulfilled.match(resultAction)) {
        // ✅ Success
        toast.success("Login Successful!");
        const user = resultAction.payload.user;
        console.log("User:", user);

        // dispatch(getUserProfile(resultAction.payload.jwt));

        // const userRole = user.role;
        // if (userRole === "ROLE_USER") {
        //   navigate("/user");
        // } else if (userRole === "ROLE_ADMIN") {
        //   navigate("/admin");
        // }
      } else {
        // ✅ Error from rejected action
        const errorMsg =
          resultAction.payload || "Login failed. Please try again.";
        toast.error(errorMsg);
        console.log("Login error:", errorMsg);
      }
    } catch (err) {
      // ✅ Any unexpected error
      toast.error("Something went wrong. Please try again.");
      console.error(err);
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  const handleForgotPassword = (e) => {
    e.preventDefault();
    console.log("forgot password email", forgotPasswordEmail);
  };
  return (
    <div
      className="min-h-screen bg-gradient-to-br from-primary/5 
    to-primary/10 flex items-center justify-center p-4 relative"
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div
            className="flex items-center justify-center 
                space-x-2 mb-4"
          >
            <div
              className="w-10 h-10 bg-primary rounded-lg flex 
                    items-center justify-center"
            >
              <Cpu className="w-6 h-6 text-primary-foreground" />
            </div>

            <span className="text-3xl font-bold text-foreground">
              BeMax Computers
            </span>
          </div>
          <h1 className="text-2xl font-bold text-foreground">
            {showForgotPassword ? "Reset Password" : "Welcome..!"}
            <p className="text-muted-foreground mt-2">
              {showForgotPassword
                ? "Enter your email to receive reset instructions"
                : "Sign in to your account to continue"}
            </p>
          </h1>
        </div>

        {!showForgotPassword && (
          <div className="bg-card rounded-2xl shadow-xl p-8">
            <form className="space-y-5" onSubmit={handleLogin}>
              <div className="space-y-3">
                <Label>Email Address</Label>
                <Input
                  onChange={handleInputChange}
                  placeholder="Enter your email"
                  type="email"
                  id="email"
                  name="email"
                  value={FormData.email}
                />
              </div>
              <div className="space-y-3">
                <Label>Password</Label>
                <Input
                  onChange={handleInputChange}
                  placeholder="Enter your Password"
                  type="password"
                  id="password"
                  name="password"
                  value={FormData.password}
                />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {/* <Checkbox
                    name="remember-me"
                    type={"checkbox"}
                    className={
                      "h-4 w-4 text-primary focus:ring-primary border-gray-300 "
                    }
                  />
                  <Label>Remember me</Label> */}
                  <Label
                    onClick={() => navigate("/signup")}
                    className="cursor-pointer text-primary"
                  >
                    Don't have an Account?
                  </Label>
                </div>
                <Button
                  onClick={() => setShowForgotPassword(true)}
                  variant={"ghost"}
                >
                  Fogot Password?
                </Button>
              </div>
              <div>
                <Button className="py-4 w-full" type="submit">
                  Login
                </Button>
              </div>
            </form>

            <Separator />

            <div className="mt-6 p-4 bg-muted rounded-lg">
              <p className="text-sm text-muted-foreground text-center">
                <strong>Demo Account: </strong>
                <br />
                Email: demo@bemax.com <br />
                Password: demo123
              </p>
            </div>
          </div>
        )}
        {showForgotPassword && (
          <div className="bg-card rounded-2xl shadow-xl p-8">
            <form className="space-y-5" onSubmit={handleForgotPassword}>
              <div className="space-y-3">
                <Label>Email Address</Label>
                <Input
                  onChange={(e) => setForgotPasswordEmail(e.target.value)}
                  placeholder="Enter your email"
                  type="email"
                  id="email"
                  name="forgotPasswordEmail"
                  value={forgotPasswordEmail}
                />
              </div>

              <div className="flex items-center justify-between">
                <Button
                  variant={"outline"}
                  onClick={() => setShowForgotPassword(false)}
                  className="py-4"
                >
                  Back to login
                </Button>
                <Button className="py-4">Send Reset Link</Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

export default Login;
