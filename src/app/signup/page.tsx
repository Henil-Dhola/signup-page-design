"use client";

import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import Field from "../../components/Field";
import Alert from "../../components/Alert";
import { signupUser } from "../../libs/api";
import { encryptPassword } from "../../libs/crypto";
import styles from "../../styles/signup.module.scss";

export default function SignupPage() {
  const [formData, setFormData] = useState({
    firstname: "",
    lastname: "",
    email: "",
    mobile: "",
    password: "",
    dob: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    
    if (!formData.firstname || !formData.lastname || !formData.email || !formData.password || !formData.mobile || !formData.dob) {
      setError("All fields are required.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      setError("Invalid email format.");
      return;
    }

    if (!/^\d{10}$/.test(formData.mobile)) {
      setError("Mobile must be 10 digits.");
      return;
    }

    const encryptedPassword = encryptPassword(formData.password);

  
    try {
      const response = await signupUser({
        ...formData,
        encryptpassword: encryptedPassword,
      });

      if (response?.status === "success") {
        setSuccess("Signup successful! Please login.");
      } else {
        setError(response?.message || "Signup failed.");
      }
    } catch {
      setError("Something went wrong. Try again.");
    }
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
      
        <div className={styles.left}>
          <div className={styles.logoRow}>
            <img src="/logo1.png" alt="Logo" />
            <p>
              Already have an account? <a href="/login">Sign In</a>
            </p>
          </div>

          <h1 className={styles.title}>Welcome To Atologist Infotech</h1>
          <p className={styles.subtitle}>Create your account</p>

          <button className={styles.googleBtn}>
            <FcGoogle size={20} />
          </button>

          <span className={styles.span}>OR</span>

      

          <form onSubmit={handleSubmit} className={styles.form}>
            <div className={styles.nameRow}>
              <Field label="First Name" name="firstname" value={formData.firstname} onChange={handleChange} placeholder="Enter your first name" />
              <Field label="Last Name" name="lastname" value={formData.lastname} onChange={handleChange} placeholder="Enter your last name" />
            </div>
            <Field label="Email" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Enter your email" />
            <Field label="Mobile" type="tel" name="mobile" value={formData.mobile} onChange={handleChange} placeholder="Enter your mobile number" />
            <Field label="Password" type="password" name="password" value={formData.password} onChange={handleChange} placeholder="Enter your password" />
            <Field label="DOB" type="text" name="dob" value={formData.dob} onChange={handleChange} placeholder="Enter your date of birth" />

            <label>I agree to</label>
            <div className={styles.checkboxRow}>
              <label><input type="checkbox"  /> Terms of Service</label>
              <label><input type="checkbox"  /> Privacy Policy</label>
            </div>

            <button type="submit" className={styles.submitBtn}>
              Create Account
            </button>
          </form>
            {error && <Alert type="error" message={error} />}
            {success && <Alert type="success" message={success} />}
        </div>

       
        <div className={styles.right}>
          <img src="/vector1.png" alt="Illustration" />
        </div>
      </div>
    </div>
  );
}
