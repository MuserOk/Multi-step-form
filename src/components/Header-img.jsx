export default function HeaderImg() {
    
    return(
       <>
        <img className="w-full" src="/images/bg-sidebar-mobile.svg" alt="sidebar-mobile"/>
        <div className="absolute top-[4%] transform left-1/2 -translate-x-1/2 flex gap-3">
            <button className="w-10 h-10 rounded-full bg-[#bfe0fc] ">1</button>
            <button className="w-10 h-10 rounded-full text-white hover:bg-[#bfe0fc] border-2 border-white">2</button>
            <button className="w-10 h-10 rounded-full text-white hover:bg-[#bfe0fc] border-2 border-white">3</button>
            <button className="w-10 h-10 rounded-full text-white hover:bg-[#bfe0fc] border-2 border-white">4</button>
        </div>
        </>
    )
};
