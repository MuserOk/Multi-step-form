import Footer from "./components/Footer"
import HeaderImg from "./components/Header-img"
import Form from "./components/form"
function App() {


  return (
    <>
    {/*modo mobile */}
      <div className="lg:hidden flex flex-col min-h-screen">
          <div className="flex-1 relative">
            <HeaderImg />
          </div>
          <div className="absolute bg-white w-[90%] h-110 z-20 inset-0 transform flex flex-col gap-4 px-10 py-8 top-24 left-1/2 -translate-x-1/2 rounded-2xl">
            <Form />
          </div>
          <div className="bg-white">
            <Footer />
          </div>
      </div>
      {/*falta steps modo laptop*/}
      <div className="hidden lg:flex w-210 m-auto my-20 bg-white rounded-2xl items-center px-4 justify-center">
        <div>
          <img src="/images/bg-sidebar-desktop.svg" alt="sidebar-desktop" />
        </div>
        <div className="flex flex-col gap-4 px-10 py-8 top-24 pt-10">
          <Form />
          <div className="flex pt-10 gap-10 flex-col items-end">
            <Footer />
          </div>
        </div>
      </div>
    </>
  )
}

export default App
