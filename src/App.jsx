import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

function App() {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    // its only use for default values when you login and logout the input field should have actual email
    defaultValues: {
      email: "test@gmail.com",
    },
    // its all did it the zod everything is in zod i mean validation  like invilde email or password
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      await new Promise((resolve) => setTimeout(resolve, 1000)); // wait 1 second

      throw new Error();
    } catch (error) {
      setError("root", {
        message: "This email is already taken",
      });
    }

    // or

    await new Promise((resolve) => setTimeout(resolve, 1000));
    console.log(data);
  };

  return (
    <div className="w-full h-screen flex flex-col justify-center items-center ">
      <form
        className="gap-2 flex flex-col w-[80%] md:w-[30%] border border-blue-300 rounded px-4 py-7"
        onSubmit={handleSubmit(onSubmit)}
      >
        <h2 className="text-4xl font-bold pb-5 text-blue-500">
          React Hook Form With Zod
        </h2>
        <input
          className="px-3 py-2 text-black text-lg rounded"
          type="text"
          placeholder="email"
          {...register(
            "email"
            // {
            //   required: "email is required",
            //   // pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,  or  > its should have the @ character
            //   validate: (value) =>
            //     // value.includes("@") || "Email must contain '@'",   orr
            //     {
            //       if (!value.includes("@")) {
            //         return "Email must be include @"
            //       }
            //       return true;
            //     },
            // }
          )}
        />
        {errors.email && (
          <div className="text-red-400 text-sm">{errors.email.message}</div>
        )}
        <input
          className="px-3 py-2 text-black text-lg rounded"
          type="password"
          placeholder="password"
          {...register(
            "password"
            // {
            //   required: "Password is required",
            //   minLength: {
            //     value: 8,
            //     message: "Password atleast 8 characters "
            //   },
            //   // or
            //   // validate: (value) =>
            //   //   value.length >= 8 || "Password must be at least 8 characters",

            // }
          )}
        />

        {errors.password && (
          <div className="text-red-400 text-sm">{errors.password.message}</div>
        )}

        <button
          disabled={isSubmitting}
          type="submit"
          className="p-3 mt-12  border border-blue-300 hover:bg-blue-500 rounded transition duration-300 ease-in-out"
        >
          {isSubmitting ? "Loading..." : "Sumit"}
        </button>

        {errors.root && (
          <div className="text-red-400 text-sm">{errors.root.message}</div>
        )}

      </form>
    </div>
  );
}

export default App;
