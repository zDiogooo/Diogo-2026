const Aula04_filme = ({titulo,genero,foto} ) => {
    return (
        <div style={estilos.fimCard}>
            <img src="https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_.jpg" alt="filme" />
            <h2>{titulo}</h2>
            <p>genero: {genero}</p>
            <button>{}</button>
        
        </div>
    )
} 

/** @type {{ [key: string]: import('react').CSSProperties }} */
const estilos = {
    

    filme : {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        margin: '10px auto',
        backgroundColor: '#fff',
        padding: '16px',
        boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.1)',
        borderRadius: '8px',
        gap: '10px',
},
filmeFoto: {
    width: '300px',
    borderRadius: '8px',
    marginBottom: '10px',

},
filmeBotao: {
    width: '100%',
    padding: '3px',
    backgroundColor: 'blue',
    color: 'white',
    border: 0,
    borderRadius: '4px',
    cursor: 'pointer',
}}