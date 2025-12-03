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

const signUpSchema = z.object({
  firstname: z.string().min(1, 'Ten bat buoc phai co'),
  lastname: z.string().min(1, 'Ho bat buoc phai co'),
  username: z.string().min(3, 'Ten dang nhap phai co it nhat 3 ky tu'),
  email: z.email("Email khong hop le"),
  password: z.string().min(6, 'Mat khau phai co it nhat 6 ky tu')
  
});

type SignUpFormValues = z.infer<typeof signUpSchema>;


export function SignupForm({
  className,
  ...props
}: React.ComponentProps<"div">) {

  const {signUp} = useAuthStore();
  
  const navigate = useNavigate();


  const {register, handleSubmit, formState: {errors, isSubmitting}} = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema)
  });

const onSubmit = async(data: SignUpFormValues) => {
  const {firstname, lastname, username, email, password} = data;

  // goi backend

  await signUp(username, password, email, firstname, lastname);
  navigate("/signin");
}



  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card className="overflow-hidden p-0 border-border">
        <CardContent className="grid p-0 md:grid-cols-2">
          <form className="p-6 md:p-8" onSubmit={handleSubmit(onSubmit)}>
            <div className=" flex flex-col gap-6">
              {/* header-logo */}
              <div className="flex flex-col item-center text-center gap-2">
                <a 
                href="/"
                className="mx-auto block w-fit text-center "
                >
                  <img src="/logo.png" alt="image" />
                </a>
                <h1 className="text-2xl font-bold"> Tao tai khoan</h1>
                <p className="text-balance text-muted-foreground">
                  Chao mung ban hihi! Hay dang ky de bat dau!
                </p>
              </div>


              {/* ho and ten */}
              <div className="grid grid-cols-2 gap-3 ">
                <div className="space-y-2 ">
                  <Label
                  htmlFor="lastname"
                  className="block text-sm font-medium"

                  >
                    Ho
                  </Label>

                  <Input
                  type="text"
                  id="lastname"
                  {...register("lastname")}
                  />
                  

                  {errors.lastname && (
                    <p className="text-destructive text-sm">
                      {errors.lastname.message}
                    </p>
                  )}


                </div>

                <div className="space-y-2">
                  <Label
                  htmlFor="firstname"
                  className="block text-sm font-medium"
                  >
                    Ten
                  </Label>
                  <Input
                  type="text"
                  id="firstname"
                  {...register("firstname")}
                  />

                  {errors.firstname && (
                    <p className="text-destructive text-sm">
                      {errors.firstname.message}
                    </p>
                  )}
                  


                </div>
              </div>


              {/* username */}
              
              <div className="flex flex-col gap-3 ">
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
                  >
                  </Input>


                  {errors.username && (
                    <p className="text-destructive text-sm">
                      {errors.username.message}
                    </p>
                  )}


              </div>


              {/* email */}
              <div className="flex flex-col gap-3 ">
                  <Label
                  htmlFor="email"
                  className="block text-sm font-medium"

                  >
                    Email
                  </Label>
                  <Input
                  type="text"
                  id="email"
                  placeholder="dodo1122@gmail.com"
                  {...register("email")}
                  >
                  </Input>

                  {errors.email && (
                    <p className="text-destructive text-sm">
                      {errors.email.message}
                    </p>
                  )}


              </div>


              {/* password */}
              <div className="flex flex-col gap-3 ">
                  <Label
                  htmlFor="password"
                  className="block text-sm font-medium"

                  >
                    Password
                  </Label>
                  <Input
                  type="password"
                  id="password"
                  {...register("password")}
                  >
                  </Input>

                  {errors.password && (
                    <p className="text-destructive text-sm">
                      {errors.password.message}
                    </p>
                  )}


              </div>

              {/* submit */}
              <Button
              type="submit"
              className="w-full"
              >

                Tao tai khoan
              </Button>

              {/* da co tai khoan */}

              <div className="text-center text-sm">
                Da co tai khoan? {" "}
                <a href="/signin"
                className="underline underline-offset-4"
                >Dang nhap</a>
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
