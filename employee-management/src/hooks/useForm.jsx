import { useState } from "react";

function useForm(initialValues) {
    //initialValues = {name: "",email: "",phone: ""}

    const [values, setValues] = useState(initialValues);
    // values = {name: "Raj",email: "raj@gmail.com",phone: ""}

    const handleChange = (event) => {
        /*
      

       event =  <input
                    name="name"
                    placeholder="Name"
                    value={values.name}
                    onChange={handleChange}
                />
        */

        /*
          event.target.value
          event.target.name
          event.target.type
          event.target.checked
        */

        const { name, value, type, checked } = event.target;

        setValues(previous => ({
            ...previous,
            [name]: type === "checkbox" ? checked : value
        }));
    };

    const resetForm = () => {
        setValues(initialValues);
    };

    return {
        values,
        handleChange,
        resetForm
    };
}

export default useForm;