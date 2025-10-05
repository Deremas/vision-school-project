"use client";
import React from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import InputField from "../InputField";
import Image from "next/image";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const schema = z.object({
  username: z
    .string()
    .min(3, { message: "Username must be at least 3 characters long!" })
    .max(20, { message: "Username must be at most 20 characters long!" }),
  email: z.string().email({ message: "Invalid email address!" }),
  password: z
    .string()
    .min(8, { message: "Password must be at least 8 characters long!" }),
  firstName: z.string().min(1, { message: "First name is required!" }),
  lastName: z.string().min(1, { message: "Last name is required!" }),
  // use string for phone and birthday because form inputs return strings
  phone: z.string().min(1, { message: "Phone number is required!" }),
  bloodType: z.string().min(1, { message: "Blood Type is required!" }),
  address: z.string().min(1, { message: "Address is required!" }),
  birthday: z.date({ message: "Birthday is required!" }),
  sex: z.enum(["male", "female"], { message: "Sex is required!" }),
  img: z.instanceof(File, { message: "Image is required!" }),
});

type inputs = z.infer<typeof schema>;

const TeacherForm = ({
  type,
  data,
}: {
  type: "create" | "update";
  data?: any;
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<inputs>({
    resolver: zodResolver(schema),
  });

  const onsubmit = handleSubmit((data) => console.log(data));

  return (
    <>
      <form action="" className="flex flex-col gap-8" onSubmit={onsubmit}>
        <h1 className="text-xl font-semibold">Create a new teacher</h1>
        <span className="text-xs text-gray-400 font-medium">
          Authentication Information
        </span>
        <div className="flex justify-between gap-4 flex-wrap">
          <InputField
            label="Username"
            name="username"
            defaultValue={data?.username}
            register={register}
            error={errors?.username}
          />
          <InputField
            label="Email"
            name="email"
            type="email"
            defaultValue={data?.email}
            register={register}
            error={errors?.email}
          />
          <InputField
            label="Password"
            name="password"
            type="password"
            defaultValue={data?.password}
            register={register}
            error={errors?.password}
          />
        </div>
        <span className="text-xs text-gray-400 font-medium">
          Personal Information
        </span>
        <div className="flex justify-between gap-4 flex-wrap">
          <InputField
            label="First Name"
            name="firstName"
            defaultValue={data?.firstName}
            register={register}
            error={errors?.firstName}
          />
          <InputField
            label="Last Name"
            name="lastName"
            defaultValue={data?.lastName}
            register={register}
            error={errors?.lastName}
          />
          <InputField
            label="Phone Number"
            name="phone"
            defaultValue={data?.phone}
            register={register}
            error={errors?.phone}
          />
          <InputField
            label="Address"
            name="address"
            defaultValue={data?.address}
            register={register}
            error={errors?.address}
          />
          <InputField
            label="Blood Type"
            name="bloodType"
            defaultValue={data?.bloodType}
            register={register}
            error={errors?.bloodType}
          />

          {/* Birthday Picker with MM/DD/YYYY & calendar icon */}
          <div className="flex flex-col gap-2 w-full md:w-1/4 relative">
            <label className="text-xs text-gray-500">Birthday</label>
            <Controller
              control={control}
              name="birthday"
              render={({ field }) => (
                <div className="relative">
                  <DatePicker
                    placeholderText="MM/DD/YYYY"
                    className="ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm w-full pr-10"
                    selected={field.value}
                    onChange={(date) => field.onChange(date)}
                    dateFormat="MM/dd/yyyy"
                    maxDate={new Date()}
                    showMonthDropdown
                    showYearDropdown
                    dropdownMode="select"
                  />
                  {/* Calendar icon */}
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-5 w-5 text-gray-400"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M6 2a1 1 0 000 2h1v1a1 1 0 102 0V4h2v1a1 1 0 102 0V4h1a1 1 0 100-2H6zM4 7a2 2 0 00-2 2v7a2 2 0 002 2h12a2 2 0 002-2V9a2 2 0 00-2-2H4zm2 2a1 1 0 011-1h6a1 1 0 011 1v2H6V9z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                </div>
              )}
            />
            {errors.birthday && (
              <p className="text-xs text-red-400">
                {errors.birthday.message?.toString()}
              </p>
            )}
          </div>
          {/* <InputField
            label="Birthday"
            name="birthday"
            defaultValue={data?.birthday}
            register={register}
            error={errors?.birthday}
            type="date"
          /> */}

          <div className="flex flex-col gap-2 w-full md:w-1/4">
            <label className="text-xs text-gray-500">Sex</label>
            <select
              className="ring-[1.5px] ring-gray-300 p-2 rounded-md text-sm w-full"
              {...register("sex")}
              defaultValue={data?.sex}
            >
              <option value="male">Male</option>
              <option value="female">Female</option>
            </select>
            {errors.sex?.message && (
              <p className="text-xs text-red-400">
                {errors.sex?.message.toString()}
              </p>
            )}
          </div>
          <div className="flex flex-col gap-2 w-full md:w-1/4">
            <label
              className="text-xs text-gray-500 flex items-center gap-2 cursor-pointer"
              htmlFor="img"
            >
              <Image src={"/upload.png"} alt="" width={28} height={28} />
              <span>Upload a Photo</span>
            </label>
            <input
              id="img"
              type="file"
              className="hidden"
              {...register("img")}
            />
            {errors.img?.message && (
              <p className="text-xs text-red-400">
                {errors.img?.message.toString()}
              </p>
            )}
          </div>
        </div>
        <button className="bg-blue-400 text-white p-2 rounded-md">
          {type === "create" ? "Create" : "Update"}
        </button>
      </form>
    </>
  );
};

export default TeacherForm;
