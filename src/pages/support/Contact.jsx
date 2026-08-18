import { Helmet } from "react-helmet-async";
import ContactFlow from "../../features/support/contact/ContactFlow";

const Contact = () => {
	return (
		<>
			<Helmet>
				<title>{import.meta.env.VITE_DEFAULT_META_TITLE} | راه های ارتباطی سایت چراغ</title>
			</Helmet>
			<ContactFlow />
		</>
	);
};

export default Contact;
