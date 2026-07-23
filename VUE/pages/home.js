import { Component } from '../componen/componen.js';
import { Navbar } from '../componen/navbar.js';
import { Footer } from '../componen/footer.js';

export class HomePages extends Component {
    render() {
      const navbar = new Navbar({ namaSekolah: 'SMK YADIKA SOREANG - home' }).render();
      const footer = new Footer().render();
      return `${navbar}
      <main>
        <h1>Welcome to SMK YADIKA SOREANG - Home</h1>
        <p>ini adalah halaman utama dari website SMK YADIKA SOREANG</p>
      </main>
      ${footer}`;
    }
}