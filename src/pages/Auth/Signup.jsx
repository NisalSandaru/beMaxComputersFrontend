import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { login, signup } from "@/Redux Toolkit/features/Auth/authThunk";
import { Cpu } from "lucide-react";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { replace, useNavigate } from "react-router-dom";
import { toast } from "sonner";

function Signup() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  function isValidSriLankanMobile(number) {
    return /^07\d{8}$/.test(number.trim());
  }

  const handleSignup = async (e) => {
    e.preventDefault();
    console.log("login..", formData);

    // ✅ Frontend validation
    if (!formData.email || !formData.password) {
      toast.error("Please fill All fields!");
      return;
    } else if (!isValidSriLankanMobile(formData.phone)) {
      toast.error("Invalide Mobile!");
      return;
    }

    try {
      const resultAction = await dispatch(signup(formData));

      if (signup.fulfilled.match(resultAction)) {
        // ✅ Success
        toast.success("Create Successful!");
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
          resultAction.payload || "Sihnup failed. Please try again.";
        toast.error(errorMsg);
        console.log("Signup error:", errorMsg);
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
          <span className="text-2xl font-bold text-muted-foreground">
            Create your account to continue
          </span>
        </div>

        <div className="bg-card rounded-2xl shadow-xl p-8">
          <form className="space-y-5" onSubmit={handleSignup}>
            <div className="space-y-3">
              <Label>Full Name</Label>
              <Input
                onChange={handleInputChange}
                placeholder="Enter your fullName"
                type="text"
                id="fullName"
                name="fullName"
                value={FormData.fullName}
              />
            </div>
            <div className="space-y-3">
              <Label>Mobile</Label>
              <Input
                onChange={handleInputChange}
                placeholder="Enter your mobile"
                type="text"
                id="phone"
                name="phone"
                value={FormData.phone}
              />
            </div>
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
                <Label
                  onClick={() => navigate("/login")}
                  className="cursor-pointer text-primary"
                >
                  Already have an Account?
                </Label>
              </div>
            </div>
            <div>
              <Button className="py-4 w-full" type="submit">
                Create
              </Button>
            </div>
          </form>
          <Separator />
        </div>
      </div>
    </div>
  );
}

export default Signup;
