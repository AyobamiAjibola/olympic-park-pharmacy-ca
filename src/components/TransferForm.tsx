import { useState, type SyntheticEvent } from "react";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import type { useFormFeedback } from "./useFormFeedback";

type HowToSteps = {
  num: string;
  title: string;
  subTitle: string;
};

export default function TransferForm({ loading, setLoading, status, setStatus }: ReturnType<typeof useFormFeedback>) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [isFormValid, setIsFormValid] = useState(false);

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "", message: "" });

    const form = e.currentTarget;
    const formData = new FormData(form);

    formData.append("access_key", import.meta.env.VITE_WEB3FORM_API_KEY);
    formData.append("subject", "New Prescription Transfer Message from Olympic Park Community Pharmacy Website");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        form.reset();
        setDateOfBirth("");
        setIsFormValid(false);
        navigate("/thank-you");
      } else {
        setStatus({type: "error", message: t("messages.transfer.err1")});
      }
    } catch (error: unknown) {
      setStatus({type: "error", message: t("messages.transfer.err2")});
      console.log(error)
    } finally {
      setLoading(false);
    }
  };

  const steps = t(
    "HomePage.switchPharmacy.howTo.steps",
    { returnObjects: true }
  ) as HowToSteps[];

  return (
    <section id="prescription" className="scroll-mt-20 lg:px-12 px-5 md:px-8 relative overflow-hidden bg-linear-to-br from-emerald-50 via-white to-blue-50 pt-10 pb-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, delay: 0.08 }}
        viewport={{ once: true, amount: 0.08 }}
        className="mx-auto max-w-7xl"
      >
        <div className="mx-auto mb-12 max-w-3xl text-center">

          <h2 data-section-heading className="inline mt-5 text-2xl tracking-tight text-main md:text-4xl">
            {t("HomePage.switchPharmacy.title")}
          </h2>

          <p className="mt-4 text-lg leading-relaxed text-gray-600 font-light">
            {t("HomePage.switchPharmacy.subTitle")}
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left Side */}
          <div className="relative">
            <div className="absolute -left-10 top-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl" />
            <div className="absolute bottom-0 right-0 h-72 w-72 rounded-full bg-blue-200/40 blur-3xl" />

            <div className="relative overflow-hidden rounded-[2rem] bg-main p-8 text-white shadow-xl">
              <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

              <h3 className="text-2xl font-bold">
                {t("HomePage.switchPharmacy.howTo.title")}
              </h3>

              <p className="mt-3 text-base leading-5 text-white/85">
                {t("HomePage.switchPharmacy.howTo.subTitle")}
              </p>

              <div className="mt-8 space-y-4">
                {steps.map((step) => (
                  <div
                    key={step.num}
                    className="flex gap-4 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white font-bold text-emerald-600">
                      {step.num}
                    </div>

                    <div className='text-left'>
                      <h4 className="font-semibold">
                        {step.title}
                      </h4>

                      <p className="mt-1 text-sm leading-tight text-white/75 font-normal">
                        {step.subTitle}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4 text-sm leading-relaxed text-white/85 backdrop-blur-md">
                {t("HomePage.switchPharmacy.howTo.bottomText")}
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="rounded-[2rem] border border-gray-100 bg-white p-6 shadow-2xl md:p-8">
            <div className="mb-8 text-center">
              <h3 className="text-3xl font-bold text-gray-900">
                {t("HomePage.switchPharmacy.transfer.title")}
              </h3>

              <p className="mx-auto mt-3 max-w-xl leading-relaxed text-gray-600">
                {t("HomePage.switchPharmacy.transfer.subTitle")}
              </p>
            </div>

            <form className="space-y-5" onSubmit={handleSubmit}
              onInput={(e) => {
                const form = e.currentTarget;
                setIsFormValid(form.checkValidity());
              }}
            >
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                style={{ display: "none" }}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <div className='flex items-center gap-1'>
                    <label className="block text-left text-sm font-semibold text-gray-700">
                      {t("HomePage.switchPharmacy.transfer.fn")}
                    </label>
                    <p className='text-red-600 text-left'>*</p>
                  </div>

                  <input
                    name="Full Name"
                    required
                    type="text"
                    placeholder="John Doe"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-main focus:bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <div className='flex items-center gap-1'>
                    <label className="block text-left text-sm font-semibold text-gray-700">
                      {t("HomePage.switchPharmacy.transfer.ph")}
                    </label>
                    <p className='text-red-600 text-left'>*</p>
                  </div>

                  <input
                    name="Phone Number"
                    required
                    type="tel"
                    placeholder="(555) 123-4567"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-main focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2 ">
                  <div className='flex items-center gap-1'>
                    <label className="block text-left text-sm font-semibold text-gray-700">
                      {t("HomePage.switchPharmacy.transfer.email")}
                    </label>
                    <p className='text-red-600 text-left'>*</p>
                  </div>

                  <input
                    name="Email"
                    required
                    type="email"
                    placeholder="john.doe@gmail.com"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-main focus:bg-white"
                  />
                </div>

                <div className="space-y-2 ">
                  <div className='flex items-center gap-1'>
                    <label htmlFor="dob" className="block text-left text-sm font-semibold text-gray-700">
                      Date Of Birth
                    </label>
                    <p className='text-red-600 text-left'>*</p>
                  </div>

                  <input
                    id="dob"
                    name="Date of Birth"
                    type="date"
                    required
                    value={dateOfBirth}
                    onChange={(e) => setDateOfBirth(e.target.value)}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-main focus:bg-white"
                  />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="space-y-2">
                  <div className='flex items-center gap-1'>
                    <label className="block text-left text-sm font-semibold text-gray-700">
                      {t("HomePage.switchPharmacy.transfer.currentPharm.name")}
                    </label>
                    <p className='text-red-600 text-left'>*</p>
                  </div>

                  <input
                    name="Pharmacy Name"
                    required
                    type="text"
                    placeholder={t("HomePage.switchPharmacy.transfer.currentPharm.placeholder")}
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-main focus:bg-white"
                  />
                </div>

                <div className="space-y-2">
                  <div className='flex items-center gap-1'>
                    <label className="block text-left text-sm font-semibold text-gray-700">
                      {t("HomePage.switchPharmacy.transfer.pharmPhone")}
                    </label>
                    <p className='text-red-600 text-left'>*</p>
                  </div>

                  <input
                    name="Pharmacy Phone Number"
                    required
                    type="tel"
                    placeholder="(555) 987-6543"
                    className="w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-main focus:bg-white"
                  />
                </div>
              </div>

              <div className="space-y-2 ">
                <div className='flex items-center gap-1'>
                  <label className="block text-left text-sm font-semibold text-gray-700">
                    {t("HomePage.switchPharmacy.transfer.prescription.name")}
                  </label>
                  <p className='text-red-600 text-left'>*</p>
                </div>

                <textarea
                  name="Prescription"
                  required
                  rows={4}
                  placeholder={t("HomePage.switchPharmacy.transfer.prescription.placeholder")}
                  className="w-full resize-none rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 outline-none transition focus:border-main focus:bg-white"
                />
              </div>
              {status && <p className={`${status.type === 'success' ? 'text-green-600' : 'text-red-600'} text-semibold`}>{status.message}</p>}
              <Button
                type="submit"
                disabled={!isFormValid || loading}
                className={`w-full px-6 py-6 font-semibold text-white shadow-lg transition ${
                  !isFormValid || loading
                    ? "cursor-not-allowed bg-gray-400"
                    : "cursor-pointer bg-main hover:bg-main-light"
                }`}
              >
                {loading
                  ? <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                  : t("HomePage.switchPharmacy.transfer.btnText")}
              </Button>

              <p className="text-center text-xs leading-relaxed text-gray-500">
                {t("HomePage.switchPharmacy.transfer.bottomText")}
              </p>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
