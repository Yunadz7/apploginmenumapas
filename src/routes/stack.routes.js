
import React from 'react';

import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import Login from '../screens/Login';
import Home_Usu_Comun from '../screens/Home_Usu_Comun';
import Homo_Usu_Restrito from '../screens/Homo_Usu_Restrito';
import MapaCliquePontos from '../screens/MapaCliquePontos';
import MapaDestinoRota from '../screens/MapaDestinoRota';
import MapaPoligono from'../screens/MapaPoligono';
import MapaPontoFixo from'../screens/MapaPontoFixo';


const Stack = createStackNavigator();

function App(){
    return ( 
       <NavigationContainer>
        <Stack.Navigator screenOptions={{headerShown: false}}>   
            <Stack.Screen name="Home_Usu_Comun" component={Home_Usu_Comun} />  
            <Stack.Screen name="Homo_Usu_Restrito" component={Homo_Usu_Restrito} />  
            <Stack.Screen name="Login" component={Login} />
            <Stack.Screen name="MapaCliquePontos" component={MapaCliquePontos} /> 
            <Stack.Screen name="MapaDestinoRota" component={MapaCliquePontos} />  
            <Stack.Screen name="MapaPoligono" component={MapaPoligono}/>
            <Stack.Screen name="MapaPontoFixo" component={MapaPoligono}/>
            

         
        </Stack.Navigator>
        </NavigationContainer>
    )
}
export default App;

