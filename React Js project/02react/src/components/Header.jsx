
import viteLogo from '/vite.svg'

function Header() {


  return (
    <header className='w-full h-full bg-gray-200 flex justify-center items-center'>
        <div className='w-full h-16 fixed top-0 left-0 flex justify-around items-center p-6 bg-yellow-400  shadow-lg'>
          <div className='left-0 flex mr-8'>
            <a href="" className='text-xl font-bold left-0 flex justify-center items-center'>
              <img src={viteLogo} alt="Vite Logo" />
            </a>
          </div>
          <nav>
            <ul className='flex space-x-6'>
              <li><a href="" className='hover:text-gray-700'>Home</a></li>
              <li><a href="" className='hover:text-gray-700'>About</a></li>
              <li><a href="" className='hover:text-gray-700'>Services</a></li>
              <li><a href="" className='hover:text-gray-700'>Contact</a></li>
            </ul>
          </nav>
          <div className='right-0 flex ml-8'>
            <a href="" className='text-xl font-bold right-0 flex justify-center items-center'>
              <button className='bg-blue-500 hover:bg-blue-300 text-white font-bold py-2 px-2 rounded-full'>Sign Up</button>
            </a>
          </div>
        
        </div>
      </header>
  );
}
export default Header;