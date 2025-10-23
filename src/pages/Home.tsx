
import { useForm } from "react-hook-form"
import { z } from "zod"
import { zodResolver } from "@hookform/resolvers/zod"

function Home() {

  const registerValid = z.object({
    username: z.string().min(3, { message: "minimal 3 karakter yak" }).max(20),
    age: z.coerce.number().min(18)
  })

  type registerSchema = z.infer<typeof registerValid>

  const form = useForm({
    resolver: zodResolver(registerValid)
  })
  const handleSubmit = (value: registerSchema) => {
    alert("Submitted")
    console.log(value)
  }

  return (
    <>
      <form onSubmit={form.handleSubmit(handleSubmit)} action="" style={{ display:"flex",flexDirection:"column" }}>
        <label htmlFor="">
          Username :
          <input type="text" {...form.register("username")} />
        </label>
        <p style={{ color:"red",fontStyle:"bold" }}>{form.formState.errors.username?.message}</p>
        <label htmlFor="">
          Age :
          <input type="number" {...form.register("age")} />
        </label>
        <p style={{ color:"red",fontStyle:"bold" }}>{form.formState.errors.age?.message}</p>
        <button>Submit</button>
      </form>
    </>
  )
}

export default Home
