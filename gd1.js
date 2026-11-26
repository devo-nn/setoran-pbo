class Media{
    constructor(nama) {
        this.nama = nama
    }

    info(){
        console.log(`nama : ${this.nama}`)
    }
}

class Mediaaudio extends Media{
    putar(menit){
        console.log(`${this.nama} dipodcast selama ${menit} menit`)
    }
}

class Mediabaca extends Media{
    baca(halaman){
        console.log(`${this.nama} dibaca untuk ${halaman} halaman`)
    }
}

class Podcast extends Mediaaudio {}

class Ebook extends Mediabaca {}

class Lagu extends Mediaaudio {}

function putarsemua(daftar){
    daftar.forEach((x) => x.putar(10))
}

function bacasemua(daftar){
    daftar.forEach((x) => x.baca(25))
}

const podcast = new Podcast('podcast_3444')
const ebook = new Ebook('ebook_3444')
const lagu = new Lagu('lagu_3444')
podcast.info()
ebook.info()
lagu.info()
putarsemua([podcast, lagu])
bacasemua([ebook])