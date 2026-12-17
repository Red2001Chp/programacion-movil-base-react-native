import { useState } from 'react';
import { View } from 'react-native';

import { Screen } from '@/layout/common/screen';
import { Button } from '@/ui/common/button';
import { Text } from '@/ui/common/text';
import { TextField } from '@/ui/common/text-field';

export default function EdadScreen() {
    const [anio, setAnio] = useState('');
    const [edad, setEdad] = useState<number | null>(null);

    function calcularEdad() {
        if (anio.trim() === '') {
            setEdad(null);
            return;
        }
        setEdad(2026 - Number(anio));
    }

    return (
        <Screen>
            <View className="flex-1 justify-center gap-4 px-6">
                <Text className="text-center text-3xl font-bold text-ink dark:text-white">
                    Calculadora de Edad
                </Text>

                <TextField
                    label="Año de nacimiento"
                    keyboardType="numeric"
                    value={anio}
                    onChangeText={setAnio}
                />

                <Button onPress={calcularEdad}>Calcular edad</Button>

                {edad !== null && (
                    <Text className="text-center text-2xl text-ink dark:text-white">
                        Su edad es: {edad} años
                    </Text>
                )}
            </View>
        </Screen>
    );
}
