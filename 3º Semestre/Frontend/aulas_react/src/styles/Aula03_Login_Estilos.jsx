/** @type {{ [key: string]: import('react').CSSProperties }} */

export const style = {
    loginConteudo: {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        margin: '1 rem'
    },
    loginCaixa: {
        boxShadow: '0px 4px 6px black',
        backgroundColor: 'white',
        padding: '20px',
        borderRadius: '8px',
        textAlign: 'center',
        width: 300
    },
    img: {
        height: 50,
        marginBottom: 10
    },
    grupoInput: {
        marginBottom: 15,
        textAlign:'left'
    },
    label: {
        display: 'block',
        fontWeight: 'bold'
    },
    input: {
        width: '100%',
        padding: 8,
        border: '1px solid #ccc',
        borderRadius: '4px'
    },
    botaoLogin:{
        width: 100,
        backgroundColor: 'red',
        color: '#ccc',
        padding: 10,
        border: 'none',
        borderRadius: 4,
        cursor: 'pointer'
    }

}