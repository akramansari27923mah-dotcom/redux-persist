import { useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { setUser, removeUser } from "../redux/slices/loginSlice"

const LoginForm = () => {

    const { loginSlice } = useSelector((res) => res)
    const dispatch = useDispatch()
    const [formValue, setFormVelue] = useState({
        username:  loginSlice ? loginSlice.username : '',
        password:  loginSlice ? loginSlice.password : ''
    })

    const handelValue = (e) => {
        const input = e.target
        const value = input.value
        const name = input.name
        setFormVelue({
            ...formValue,
            [name]: value
        })
    }

    const login = (e) => {
        e.preventDefault()
        console.log(formValue);
    }


    const rememberMe = (e) => {
        const checked = e.target.checked ? 1 : 0;

        if (checked) {
            dispatch(setUser(formValue))
        }
        else {
            dispatch(removeUser())
        }

    }

    return (
        <div className='flex justify-center bg-gray-200 items-center w-full min-h-screen '>
            <form className='bg-white p-4 rounded-lg w-3/12 space-y-3 shadow-sm' onSubmit={login}>
                <h1 className='text-center font-semibold text-lg'>Login Form</h1>
                <div className='flex flex-col gap-2'>
                    <lable>UserName</lable>
                    <input
                        onChange={handelValue}
                        placeholder='@username'
                        value={formValue.username}
                        name="username"
                        type="email"
                        className='outline-none p-3 text-sm focus:border-gray-500 rounded-lg border border-gray-300'
                    />
                </div>
                <div className='flex flex-col gap-2'>
                    <lable>Password</lable>
                    <input
                        onChange={handelValue}
                        placeholder='*********'
                        name="password"
                        value={formValue.password}
                        type="text"
                        className='outline-none p-3 text-sm focus:border-gray-500 rounded-lg border border-gray-300'
                    />
                </div>

                <div className='flex items-center gap-3'>
                    <input
                        type="checkbox"
                        checked={loginSlice ? true : false}
                        className='cursor-pointer'
                        onChange={rememberMe} />
                    <label className='text-sm disabled:cursor-not-allowed font-semibold'>Remember me !</label>
                </div>

                <button 
                disabled={!formValue.password || !formValue.username}
                className='bg-indigo-500 mt-2 disabled:opacity-80 opacity-100 disabled:cursor-not-allowed cursor-pointer text-white px-4 py-2 rounded-sm'>Login</button>
            </form>

            <button className="absolute top-5 right-5 px-4 py-2 rounded-sm bg-white text-black">dark mide </button>
        </div>

    )
}

export default LoginForm