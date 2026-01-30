import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { setUser } from "../redux/features/auth/authSlice";
import { Button } from "../components/ui/Button";
import { Input } from "../components/ui/Input";
import { toast } from "sonner";

export default function Login() {
  const [email, setEmail] = useState("");
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Please enter your email");
      return;
    }
    const token = "fake-jwt-token-" + Date.now();
    dispatch(setUser({ user: { email }, token }));
    toast.success("Logged in successfully");
    navigate("/");
  };

  return (
    <div className='flex min-h-screen items-center justify-center bg-gray-50'>
      <div className='w-full max-w-md space-y-8 rounded-xl bg-white p-10 shadow-lg'>
        <div className='text-center'>
          <h2 className='mt-6 text-3xl font-extrabold text-gray-900'>
            Sign in to TaskTracker
          </h2>
          <p className='mt-2 text-sm text-gray-600'>
            Enter your email to access your tasks
          </p>
        </div>
        <form className='mt-8 space-y-6' onSubmit={handleLogin}>
          <div className='-space-y-px rounded-md shadow-sm'>
            <div>
              <Input
                type='email'
                placeholder='Email address'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className='rounded-b-md rounded-t-md'
              />
            </div>
          </div>

          <div>
            <Button type='submit' className='w-full'>
              Sign in
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
