import './SearchBar.css'

export default function SearchBar({placeHolder}){
    return(
        <form className='search-bar'>
            <input type="text" placeholder={placeHolder} className='search-input'/>
        </form>
    )
}