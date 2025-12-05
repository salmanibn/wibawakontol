import React from "react";

const Header = () => {
	return (
		<header className="w-full bg-blue-800 text-white px-8 py-4 flex items-center justify-between shadow-md">
			<h1 className="m-0 text-xl tracking-wider font-bold">Wibawa Monitoring</h1>
			<nav className="flex space-x-8">
				<a href="#" className="text-white no-underline hover:text-red-300">Home</a>
				<a href="#" className="text-white no-underline hover:text-blue-300">About</a>
				<a href="#" className="text-white no-underline hover:text-blue-300">Contact</a>
			</nav>
		</header>
	);
};

export default Header;
