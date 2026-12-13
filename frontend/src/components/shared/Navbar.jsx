import React from "react";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Avatar, AvatarBadge, AvatarImage, AvatarFallback } from "../ui/avatar";
import { Button } from "../ui/button";
import { User2, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { USER_API_ENDPOINT } from "@/utils/constant";
import { setUser } from "@/redux/authSlice";
import { toast } from "sonner";

const Navbar = () => {
  const { user } = useSelector((store) => store.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const logoutHandler = async () => {
    try {
      const res = await axios.get(`${USER_API_ENDPOINT}/logout`, {
        withCredentials: true,
      });
      if (res.data.success) {
        dispatch(setUser(null));
        navigate("/");
        toast.success(res.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || "Logout failed");
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b">
      <div className="flex items-center justify-between mx-auto max-w-7xl h-16 px-4">
        <h1 className="text-2xl font-bold tracking-tight">
          <Link to="/">
            <span className="text-indigo-600">Hire</span>
            <span className="text-gray-900">Hub</span>
          </Link>
        </h1>

        <nav>
          <ul className="flex font-medium gap-6 items-center text-gray-700">
            {user && user?.role === "recruiter" ? (
              <>
                <li className="cursor-pointer hover:text-indigo-600 transition-colors">
                  <Link to="/admin/companies">Companies</Link>
                </li>
                <li className="cursor-pointer hover:text-indigo-600 transition-colors">
                  <Link to="/admin/jobs">Jobs</Link>
                </li>
              </>
            ) : (
              <>
                <li className="cursor-pointer hover:text-indigo-600 transition-colors">
                  <Link to="/">Home</Link>
                </li>
                <li className="cursor-pointer hover:text-indigo-600 transition-colors">
                  <Link to="/jobs">Jobs</Link>
                </li>
              </>
            )}
          </ul>
        </nav>

        {!user ? (
          <div className="flex items-center gap-2">
            <Link to="/login">
              <Button variant="ghost" className="font-medium">
                Login
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium shadow-sm">
                Sign Up
              </Button>
            </Link>
          </div>
        ) : (
          <Popover>
            <PopoverTrigger
              nativeButton={false}
              render={<Avatar className="cursor-pointer" />}
            >
              <AvatarImage
                src={
                  user?.profile?.profilePhoto || "https://github.com/shadcn.png"
                }
                alt="profile"
              />
              <AvatarBadge className="bg-green-600 dark:bg-green-800" />
            </PopoverTrigger>

            <PopoverContent className="w-80 p-4" align="end">
              <div className="flex flex-col gap-4">
                <div className="flex items-center gap-3">
                  <Avatar className="cursor-pointer">
                    <AvatarImage
                      src={
                        user?.profile?.profilePhoto ||
                        "https://github.com/shadcn.png"
                      }
                      alt="profile"
                    />
                    <AvatarFallback>
                      {user?.fullName?.charAt(0) || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <div className="min-w-0">
                    <h4 className="font-medium truncate">{user?.fullName}</h4>
                    {user && user?.role === "student" && (
                      <p className="text-sm text-muted-foreground truncate">
                        {user?.profile?.bio || "No bio available"}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col gap-1 border-t pt-2">
                  {user && user?.role === "student" && (
                    <Link to="/profile">
                      <Button
                        variant="ghost"
                        className="justify-start gap-2 w-full font-normal"
                      >
                        <User2 className="h-4 w-4" />
                        View Profile
                      </Button>
                    </Link>
                  )}

                  <Button
                    onClick={logoutHandler}
                    variant="ghost"
                    className="justify-start gap-2 w-full font-normal text-red-600 hover:text-red-600 hover:bg-red-50"
                  >
                    <LogOut className="h-4 w-4" />
                    Log Out
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        )}
      </div>
    </header>
  );
};

export default Navbar;
