export default function Form() {
    return (
        <>
            <h2 className="text-[#1e3655] text-2xl font-extrabold">Personal Info</h2>
            <p className="text-gray-400">Please provide your name, email address, and phone number.</p>
            <div className="flex flex-col gap-2">
                <label className=" text-[#1e3655] font-black" htmlFor="">Name</label>
                <input className=" border-1 border-gray-400 px-2 rounded py-1" type="text" placeholder="e.g. Stephen King" />
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-[#1e3655] font-black" htmlFor="">Email Address</label>
                <input className="border-1 border-gray-400 px-2 rounded py-1" type="email" placeholder="e.g. stephenking@lorem.com" />
            </div>
            <div className="flex flex-col gap-2">
                <label className="text-[#1e3655] font-black" htmlFor="">Phone Number</label>
                <input className="border-1 border-gray-400 px-2 rounded py-1" type="number" placeholder="e.g. +1234567890" />
            </div>
        </>
    )
};
