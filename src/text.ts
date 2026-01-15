/**
 * Первый пример 
 */
interface Light {
  type: 'light';
  brightness: number;
}

interface Thermostat {
  type: 'thermostat';
  temperature: number;
}

interface MotionSensor {
  type: 'sensor';
  detected: boolean;
}

type SmartDevice = Light | Thermostat | MotionSensor;

function isSmartDevice(data: any): data is SmartDevice {
  if(data === null || typeof data !== 'object') return false;

  //Проверка по полю type
  switch (data.type) {
    case 'light':
      return typeof data.brightness === 'number';
    case 'thermostat':
      return typeof data.temperature === 'number';
    case 'sensor':
      return typeof data.detected === 'boolean';
      default:
        return false;
  }
}

function handleDevice(device: unknown) {
  if(isSmartDevice(device)){
    switch(device.type) {
      case "light": 
      console.log(`Яркость: ${device.brightness}`);
      break;
      case "thermostat":        
      console.log(`Температура: ${device.temperature}`);
      break;
      case "sensor":
      console.log(`Движение: ${device.detected}`);      
      break;
      
      default:
        const _check: never = device;
        return _check;
    }
  }else {
    console.log("Неизвестное устройство или неверные данные");
    
  }
}

// Проверь работу:
handleDevice({ type: 'light', brightness: 80 });     // Должно работать
handleDevice({ type: 'thermostat', temperature: 22 }); // Должно работать
handleDevice({ type: 'light', color: 'red' }); 

/**
 * Второй пример
 */

interface Plane {
  type: 'plane';
  maxAltitude: number;
}

interface Train {
  type: 'train';
  carriages: number;
}

interface Ship {
  type: 'ship';
  displacement: number;
}

type Transport = Plane | Train | Ship;

function isTransport(obj: any): obj is Transport {
  if(obj === null || typeof obj !== 'object') return false;

  switch(obj.type) {
    case 'plane':
      return typeof obj.maxAltitude === 'number';
    case 'train':
      return typeof obj.carriages === 'number';
    case 'ship':
      return typeof obj.displacement === 'number'
      default:
        return false;
  }
}

function moveTransport(vehicle: unknown){
  if(isTransport(vehicle)){
    switch(vehicle.type) {
      case 'plane':
        console.log(`Самолет летит на высоте: ${vehicle.maxAltitude} км.`);
        break;
      case "train":
        console.log(`Поезд в составе имеет: ${vehicle.carriages} вагонов.`);
        break;            
      case "ship":
        console.log(`Водоизмещение корабля составляет: ${vehicle.displacement} литров.`);
        break;
        
        default :
          const _exhaustive: never = vehicle;
          return _exhaustive;
        }
      }else {
        console.log("Это не транспорт!");
  }
}

//проверки
moveTransport({ type: 'plane', maxAltitude: 10000 });
moveTransport({ type: 'train', carriages: 12 });
moveTransport({ type: 'ship', displacement: 50000 });