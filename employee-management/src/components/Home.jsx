import { Formik, Form, Field } from "formik";

function Home() {

  return (
    <Formik
      initialValues={{
        accountType: "",
        services: [],
        accepted: false
      }}
      onSubmit={(values) => console.log(values)}
    >
      <Form>
        <h2>ABC Bank Services</h2>

        <label>Account Type</label>

        <Field as="select" name="accountType">
          <option value="">Select Account</option>
          <option value="Savings">Savings</option>
          <option value="Current">Current</option>
        </Field>

        <p>Select Services</p>

        <label>
          <Field type="checkbox" name="services" value="SMS Alerts" />
          SMS Alerts
        </label>

        <label>
          <Field type="checkbox" name="services" value="Internet Banking" />
          Internet Banking
        </label>

        <label>
          <Field type="checkbox" name="services" value="Mobile Banking" />
          Mobile Banking
        </label>

        <p>
          <Field type="checkbox" name="accepted" />
          Accept Terms and Conditions
        </p>

        <button type="submit">Submit</button>
      </Form>
    </Formik>
  );
}

export default Home;