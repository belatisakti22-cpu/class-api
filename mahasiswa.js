class MahasiswaAPI {
  constructor() {
    this.data = [
      { id: 1, nama: "Ega", jurusan: "Informatika" },
      { id: 2, nama: "Puspita", jurusan: "Sistem Informasi" }
    ];
  }

  // GET ALL
  getAll() {
    return this.data;
  }

  // GET BY ID
  getById(id) {
    return this.data.find(item => item.id === id);
  }

  // CREATE
  create(body) {
    const newData = {
      id: this.data.length + 1,
      nama: body.nama,
      jurusan: body.jurusan
    };
    this.data.push(newData);
    return newData;
  }

  // UPDATE
  update(id, body) {
    const index = this.data.findIndex(item => item.id === id);
    if (index === -1) return null;

    this.data[index] = {
      id,
      nama: body.nama || this.data[index].nama,
      jurusan: body.jurusan || this.data[index].jurusan
    };

    return this.data[index];
  }

  // DELETE
  delete(id) {
    const index = this.data.findIndex(item => item.id === id);
    if (index === -1) return null;

    return this.data.splice(index, 1)[0];
  }
}

module.exports = MahasiswaAPI;