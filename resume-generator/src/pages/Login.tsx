import {
    Field,
    FieldDescription,
    FieldGroup,
    FieldLabel,
    FieldSet,
} from "@/components/ui/field"

import { Input } from "@/components/ui/input"
import { Card, CardContent, CardTitle } from "../components/ui/card"
import { Button } from "../components/ui/button"
import {Link} from 'react-router'
import { FaFacebook, FaGithub, FaGoogle, FaInstagram } from "react-icons/fa6";


export function Login() {

    return (
        <div className="justify-center items-center h-screen flex bg-gray-200">
            <Card className="px-9 my-6 shadow-lg">
                <CardTitle className="text-3xl text-center">Login to Create a stunning Resume</CardTitle>
                <CardContent>
                    <p className="mb-6 mt-3 text-center text-sm text-gray-700">
                        Enter your email below to create your account
                    </p>
                    <div className=" md:flex gap-2.5 mt-2">
                        <Button className="  bg-black mb-2.5 md:mb-0 md:w-auto w-full ">
                            <FaGithub /><p>Continue with GitHub</p>
                        </Button>

                        <Button className=" bg-black md:w-auto w-full  ">

                            <FaGoogle />  Continue with Google

                        </Button>
                    </div>

                </CardContent>
                <div className="flex">
                    <hr className="grow mr-3" />
                    <span className="text-sm bottom-3 relative text-gray-500">Or continue with</span>
                    <hr className="grow  ml-3" />
                </div>

                <FieldSet className="bottom-4 relative">
                    <FieldGroup>
                        <Field>
                            <FieldLabel htmlFor="firstName">Email</FieldLabel>
                            <Input id="firstname" type="text" placeholder="name@example.com" className="bg-gray-100" />

                        </Field>
                        <Field>
                            <FieldLabel htmlFor="password">Password</FieldLabel>
                            <FieldDescription>
                                Must be at least 8 characters long.
                            </FieldDescription>
                            <Input id="password" type="password" placeholder="••••••••" className="bg-gray-100 " />

                            <div className="flex justify-between gap-0.5 items-center">
                                <div className=" flex items-center gap-2">
                                    <Input id="remember" type="checkbox" className="w-5 " />
                                    <FieldLabel htmlFor="remember">Remember me</FieldLabel>
                                </div>


                                <div className=" text-right">
                                    <a href="#" className="text-sm text-blue-600 hover:underline">
                                        Forgot password?
                                    </a>
                                </div>
                            </div>





                        </Field>

                    </FieldGroup>




                </FieldSet>
                <Button className="w-30 mx-auto top-2 relative  bg-black ">Sign in</Button>

                <p className="text-center text-gray-400">or sign in with other accounts?</p>

                <div className="flex justify-center mx-auto gap-2">
                    <FaGoogle className=" mx-auto rounded-sm  text-gray-600 w-7 h-7 cursor-pointer" />
                    <FaGithub className="  mx-auto  text-gray-600 w-7 h-7 cursor-pointer" />
                    <FaFacebook className="mx-auto  text-gray-600 w-7 h-7 cursor-pointer" />
                    <FaInstagram className="mx-auto  text-gray-600 w-7 h-7 cursor-pointer" />
                </div>
                <p className="text-center">Don't have an account? <Link to={"/CreateAccount.tsx"} className="text-blue-500">Click here to sign up</Link></p>
            </Card>
        </div>

    )
}
