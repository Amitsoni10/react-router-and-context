function About() {
  return (
    <div className="py-16 bg-white dark:bg-gray-900">
      <div className="container m-auto px-6 text-gray-600 dark:text-gray-300 md:px-12 xl:px-6">
        <div className="space-y-6 md:space-y-0 md:flex md:gap-6 lg:items-center lg:gap-12">
          <div className="md:5/12 lg:w-5/12">
            <img
              src="https://images.pexels.com/photos/6214472/pexels-photo-6214472.jpeg"
              alt="image"
            />
          </div>
          <div className="md:7/12 lg:w-6/12">
            <h2 className="text-2xl text-gray-900 dark:text-gray-100 font-bold md:text-4xl">
              RUBIQ ENTERPRISES
            </h2>
            <p className="mt-6 text-gray-600 dark:text-gray-300">
              RUBIQ ENTERPRISES is a trusted online retailer committed to
              bringing quality products straight to your doorstep. From everyday
              essentials to carefully curated lifestyle picks, we source item
              with an eye for durability, value, and customer satisfaction. Our
              growing catalog is built around one simple promise — dependable
              products at honest prices, backed by service you can rely on.
            </p>
            <p className="mt-4 text-gray-600 dark:text-gray-300">
              Since our beginning, we have focused on making online shopping
              simple, secure, and genuinely rewarding. With fast shipping,
              hassle-free returns, and a support team that actually listens, we
              treat every order as the start of a lasting relationship. Whether
              you are a first-time visitor or a returning customer, RUBIQ
              ENTERPRISES is here to make sure you shop with complete
              confidence.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
