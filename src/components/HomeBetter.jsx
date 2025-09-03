import React from "react";
import { Link } from "react-router-dom";
const HomeBetter = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* Header Section */}
      <section className="relative bg-gray-900 text-white py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight">
            We <span className="text-orange-500">know how</span> to <br /> make{" "}
            <span className="text-orange-500">a home</span> better
          </h1>
          <p className="mt-6 text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
            With our expertise and attention to detail, we know how to enhance
            every aspect of your home, creating spaces that are more beautiful,
            functional, and comfortable
          </p>
        </div>
      </section>

      {/* Booking Form Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-5xl mx-auto px-6 md:px-8">
          <div className="bg-white shadow-xl p-10 md:p-12">
            <h2 className="text-3xl font-bold text-gray-800 text-center mb-10">
              Book a Free Consultation
            </h2>
            <form action="book-appointment.php" method="POST" className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <label
                  htmlFor="first"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  FirstName
                </label>
                <input required
                  type="text"
                  id="first"
                  name="first"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800"
                />
              </div>
              <div>
                <label
                  htmlFor="last"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  LastName
                </label>
                <input required
                  type="text"
                  id="last"
                  name="last"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Email *
                </label>
                <input required
                  type="email"
                  id="email"
                  name="email"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800"
                />
              </div>

              {/* Phone */}
              <div>
                <label
                  htmlFor="phone"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Phone *
                </label>
                <input required
                  type="tel"
                  id="phone"
                  name="phone"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800"
                />
              </div>

              {/* Message */}
              <div className="col-span-1 md:col-span-2">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-gray-700 mb-2"
                >
                  Message
                </label>
                <textarea required
                  id="message"
                  name="message"
                  rows="6"
                  className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500 text-gray-800 resize-none"
                ></textarea>
              </div>

  <div className="col-span-1 md:col-span-2 text-sm text-gray-600 border border-orange-500 rounded-md p-4">
  <p className="font-semibold mb-3">Terms & Conditions *</p>
  <ul className="space-y-4 text-gray-700">
    <li className="flex items-start space-x-2">
      <input
        type="checkbox"
        id="terms1"
        name="terms"
        required
        className="mt-1 h-5 w-5 text-orange-600 border-orange-500 rounded focus:ring-orange-500 accent-orange-500"
      />
      <label htmlFor="terms1" className="flex-1">
        I agree to the terms & conditions and the privacy policy as documented.{" "}
        <Link to="/privacy-policy"
          className="text-orange-500 hover:underline font-medium"
        >
          here
        </Link>
        . No mobile information will be shared with third parties/affiliates for
        marketing/promotional purposes. All the above categories exclude text
        messaging originator opt in data and consent; this information will not
        be shared with any third parties.
      </label>
    </li>

    <li className="flex items-start space-x-2">
      <input
        type="checkbox"
        id="terms2"
        name="terms"
        className="mt-1 h-5 w-5 text-orange-600 border-orange-500 rounded focus:ring-orange-500 accent-orange-500"
      />
      <label htmlFor="terms2" className="flex-1">
        I agree to receive marketing text messages once a week regarding sales
        and other promotional events at the phone number provided above to 
        BrunoCustomsRemodelingLLC. Message & data rates may apply. Reply STOP to no
        longer receive messages at any time. Text HELP for help or Reply at
        +1 (219) 545-1385
      </label>
    </li>

    <li className="flex items-start space-x-2">
      <input
        type="checkbox"
        id="terms3"
        name="terms"
        className="mt-1 h-5 w-5 text-orange-600 border-orange-500 rounded focus:ring-orange-500 accent-orange-500"
      />
      <label htmlFor="terms3" className="flex-1">
        I agree to receive customer support text messages as needed for the
        orders that I have placed at the phone number provided above to
        BrunoCustomsRemodelingLLC. Message & data rates may apply. Reply STOP to no
        longer receive messages at any time. Text HELP for help or Help at
         +1 (219) 545-1385
      </label>
    </li>
  </ul>
</div>


              {/* Submit */}
              <div className="col-span-1 md:col-span-2">
                <button
                  type="submit"
                  className="w-full bg-orange-600 text-white py-4 text-lg font-semibold hover:bg-orange-700 transition duration-300 shadow-lg"
                >
                  Book Appointment
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Bottom Orange Bar */}
      <div className="bg-orange-600 h-16"></div>
    </div>
  );
};

export default HomeBetter;
