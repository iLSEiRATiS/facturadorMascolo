import { AfipService } from '../services/afip.service';

async function testAfipConnection() {
  console.log('Iniciando prueba de conexión con AFIP...');
  try {
    const tipos = await AfipService.getVoucherTypes();
    console.log('✅ Conexión exitosa. Se obtuvieron los tipos de comprobantes:');
    console.log(tipos.slice(0, 5), '... (mostrando los primeros 5)');
    console.log('\nTu certificado y autorización funcionan correctamente con los servidores de ARCA (AFIP).');
  } catch (error: any) {
    console.error('❌ Error al conectar con AFIP:');
    console.error(error.message);
    if (error.message.includes('401')) {
      console.log('\nEl error 401 indica que los servidores aún no han propagado la autorización de la clave fiscal.');
      console.log('Debes seguir esperando un rato más.');
    }
  }
}

testAfipConnection();
