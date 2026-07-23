export class Component {
    constructor(props = {}) {
        //Props data yang di kirim dari luar ke komponen
        this.props = props;
    }
    render() {
        throw new Error(`render() class belum dibuat`);
    }
}