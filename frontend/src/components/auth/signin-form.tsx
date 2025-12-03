import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@radix-ui/react-label"
import {z} from "zod"
import {useForm} from "react-hook-form"
import {zodResolver} from "@hookform/resolvers/zod"
import { useAuthStore } from "@/store/useAuthStore"
import { useNavigate } from "react-router"



const signInSchema = z.object({
  username: z.string().min(3, 'Ten dang nhap phai co it nhat 3 ky tu'),
  password: z.string().min(6, 'Mat khau phai co it nhat 6 ky tu')
});

type SignInFormValues = z.infer<typeof signInSchema>;


export function SigninForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const {signIn} = useAuthStore();
  const navigate =useNavigate();


  const {register, handleSubmit, formState: {errors, isSubmitting}} = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema)
  });

const onSubmit = async(data: SignInFormValues) => {
  const {username, password} = data;
  await signIn(username, password);
  navigate("/");


}



  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0 border-border">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleSubmit(onSubmit)}>
            <div className=" flex flex-col gap-6">
              {/* header-logo */}
              <div className="flex flex-col items-center text-center">
                <a href="/"
                className="block w-fit mx-auto text-center"
                >
                    <img src="logo.png" alt="not-found" />
                </a>
                <h1 className="text-2xl font-bold">Dang nhap</h1>
                <p className="text-balance text-muted-foreground ">Chao mung ban dang nhap!</p>
              </div>

              {/* username */}

              <div className="flex flex-col gap-3">
                <Label
                htmlFor="username"
                className="block text-sm font-medium"
                >
                  Ten dang nhap
                </Label>
                <Input
                type="text"
                id="username"
                placeholder="dodo1122"
                {...register("username")}
                />

                {
                  errors.username && (
                    <p className="text-destructive text-sm">
                      {errors.username.message}
                    </p>
                  )

                }
              </div>

              {/* password */}
              <div className="flex flex-col gap-3">
                <Label
                htmlFor="password"
                className="block text-sm font-medium"
                >
                  Mat khau
                </Label>
                <Input
                type="password"
                id="password"
                {...register("password")}

                />
              </div>

              {
                  errors.password && (
                    <p className="text-destructive text-sm">
                      {errors.password.message}
                    </p>
                  )

                }

              {/* submit */}
              <Button
              type="submit"
              className="w-full cursor-pointer"
              >

                Dang nhap
              </Button>

              {/* Chua co tai khoan */}

              <div className="text-center text-sm">
                Chua co tai khoan? {" "}
                <a href="/signup"
                className="underline underline-offset-4"
                >Dang ky</a>
              </div>


            </div>

          </form>
          <div className="bg-muted relative hidden md:block">
            <img
              src="demo.png"
              alt="Image"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </CardContent>
      </Card>
      <div className="text-balance text-xs px-6 text-center *:[a]:hover:text-primary text-muted-foreground *:[a]:underline *:[a]:underline-offset-4">
        By clicking continue, you agree to our <a href="#">Terms of Service</a>{" "}
        and <a href="#">Privacy Policy</a>.
      </div>
    </div>
  )
}