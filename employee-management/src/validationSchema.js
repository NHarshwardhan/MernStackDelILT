import * as Yup from "yup"

const validationSchema = Yup.object({
   
      name: Yup.string().required("Name is required"),
      email: Yup.string().email('Enter a valid email').required("Email is required"),
      password:Yup.string().min(8,'Password must be atleast 8 characters').required('Password is required'),
      phone: Yup.string().matches(/^[0-9]{10}$/, 'Enter a valid 10-digit phone number').required("phone number is required")

})

export default validationSchema