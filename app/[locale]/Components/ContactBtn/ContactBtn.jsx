const fetchWhats = async (locale) => {
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_DBURL}/api/setting`, {
      next: { revalidate: 0 },
      headers: {
        Accept: "application/json",
        "accept-language": locale,
      },
    });
    const result = await res.json();
    // console.log("This iss what's app", result.data.whatsapp);

    return result.data.whatsapp;
  } catch (error) {
    console.log(error);
  }
};

const ContactBtn = async ({ locale }) => {
  try {
    const data = await fetchWhats(locale);
    if (!data) {
      return "";
    }
    return (
      <a
        href={`https://wa.me/${data}`}
        className="fixed w-16 h-16 bottom-10 left-10 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg contact_button"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg"
          alt="WhatsApp"
          className="w-10 h-10"
        />
      </a>
    );
  } catch (error) {
    console.log(error);
  }
};

export default ContactBtn;
