export default function erroHandling (erro) {
    if (erro.code === 'ENOENT'){
        throw new Error('File not found!')
    } else {
        return 'Application Error!'
    }
}
