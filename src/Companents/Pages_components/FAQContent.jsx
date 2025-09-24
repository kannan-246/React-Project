import React, { useState } from "react";

const faqs = [
  { question: "What is your return policy ?",
    answer: "We offer a hassle-free return policy. If you're not satisfied with your purchase, you can return it within 30 days for a full refund or exchange. Please refer to our Returns & Exchanges page for detailed instructions."
  },
  { question: "How can I track my order ?", 
    answer: "Tracking your order is easy! Once your order is shipped, we'll send you a confirmation email with a tracking number. You can use this number to track your order's status on our Order Tracking page." 
  },
  { question: "What payment methods do you accept ?",
    answer: "We accept major credit cards (Visa, MasterCard, American Express) and PayPal for secure and convenient payments."
  },
  { question: "Do you offer international shipping ?",
    answer: "Yes, we offer international shipping to most countries. Shipping fees and delivery times may vary based on your location. Please refer to our Shipping Information page for more details."
  },
  { question: "How can I contact your customer support ?", 
    answer:"You can reach our friendly customer support team through our Contact Us page, where you'll find a contact form and our email address. We're here to assist you with any questions or concerns you may have." 
  },
  { question: "How do I care for my garments ?", 
    answer: "Care instructions can usually be found on the product's care label or on the product page itself. We recommend following the provided guidelines to ensure the longevity and quality of your items." 
  },
  { question: "Do you offer gift wrapping services ?", 
    answer: "Yes, we offer gift wrapping services for a small additional fee. You can select this option during the checkout process."
  },
  { question: "Do you offer online ordering and shipping ?", 
    answer:"Yes, we offer online ordering with shipping options available. Contact us for more information."
  },
  { question: "Can I sign up for exclusive offers and updates ?",
    answer:"Absolutely! Join our newsletter to receive exclusive offers, promotions, and updates on the latest fashion trends. You can sign up at the bottom of our homepage."
  },
  { question: "How do I create an account ?",
    answer: "Creating an account is easy! Simply click on the “Sign Up” link at the top of the page and follow the prompts to enter your information. You'll then have access to order history, wishlists, and faster checkout." 
  },
];

const MyFAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
      <>

      <h1 className="m-5 text-center">FAQ</h1>

    <div className="container mx-auto p-6 grid grid-cols-1 md:grid-cols-2  gap-4" id="grid">
      {faqs.map((faq, index) => (
        <div
          key={index}
          className="border rounded-lg p-1 cursor-pointer shadow-sm"
          onClick={() => toggleFAQ(index)}
        >
          <div className="d-flex justify-content-between">
            <h5 className="text-lg font-semibold">{faq.question} </h5>
            <span className="text-xl font-bold fs-3 me-3">
              {openIndex === index ? "-" : "+"}
            </span>
          </div>
          {openIndex === index && (
            <p className="mt-2 text-gray-600">{faq.answer}</p>
          )}
        </div>
      ))}
    </div>
    </>
  );
};

export default MyFAQ;
