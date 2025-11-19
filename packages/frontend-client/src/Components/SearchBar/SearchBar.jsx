import './SearchBar.css'

// 1. Aceptamos 'onSubmit' como prop
export default function SearchBar({ placeHolder, value, onChange, onSubmit }){
    
    return(
        // 2. Pasamos el 'onSubmit' al formulario
        <form className='search-bar' onSubmit={onSubmit}>
            <input 
                type="text" 
                placeholder={placeHolder} 
                className='search-input'
                value={value}
                onChange={onChange}
            />
        </form>
    )
}