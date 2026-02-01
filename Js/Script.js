const app = Vue.createApp({
    data(){
        return{
            nombre: '',
            cantidad: 0,
            precio: 0,
            productos: [],
            nextId: 1,
            ivaRate: 0.16 // tasa de IVA (16%)
        }
    },
    computed:{
        // Suma total de todos los productos (precio * cantidad)
        sumaTotal(){
            return this.productos.reduce((acc, p) => acc + p.precio * p.cantidad, 0);
        },
        // IVA calculado a partir de sumaTotal y la tasa ivaRate
        iva(){
            return parseFloat((this.sumaTotal * this.ivaRate).toFixed(2));
        },
        // Total con IVA
        totalConIva(){
            return parseFloat((this.sumaTotal + this.iva).toFixed(2));
        }
    },
    methods:{
        guardar(){
            if(this.nombre && this.cantidad && this.precio){
                const cantidad = Number(this.cantidad);
                const precio = Number(this.precio);
                this.productos.push({
                    id: this.nextId++,
                    nombre: this.nombre,
                    cantidad,
                    precio
                });
                // Limpiar los campos
                this.nombre = '';
                this.cantidad = 0;
                this.precio = 0;
            }
        },
        incrementarCantidad(id){
            const producto = this.productos.find(p => p.id === id);
            if(producto){
                producto.cantidad++;
            }
        },
        decrementarCantidad(id){
            const producto = this.productos.find(p => p.id === id);
            if(producto && producto.cantidad > 1){
                producto.cantidad--;
            }
        },
        eliminarProducto(id){
            this.productos = this.productos.filter(p => p.id !== id);
        }
    }
});
const app1 = app.mount('#componente')

 