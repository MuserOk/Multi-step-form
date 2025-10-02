export default function Footer() {

    return (
        <>
            <div className="h-20 flex justify-end px-6 items-center ">
                <button className="hidden">Go back</button>
                <button className="bg-[#01285b] text-white px-4 py-2 rounded">Next Stop</button>
            </div>
            <div className="text-center text-xs">
                Challenge by <a className="text-blue-400" href="https://www.frontendmentor.io?ref=challenge" target="_blank">Frontend Mentor</a>.
                Coded by <a className="text-blue-500" href="https://github.com/MuserOk">MuserOk</a>.
            </div>
        </>
    )
};
