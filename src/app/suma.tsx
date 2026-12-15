import { useState } from 'react';
import { View } from 'react-native';

import { Screen } from '@/layout/common/screen';
import { Button } from '@/ui/common/button';
import { Text } from '@/ui/common/text';
import { TextField } from '@/ui/common/text-field';

export default function SumaScreen() {
    const [numero1, setNumero1] = useState('');
    const [numero2, setNumero2] = useState('');
    const [resultado, setResultado] = useState(0);

    function sumar() {
        setResultado(Number(numero1) + Number(numero2));
    }

    return (
        <Screen>
            <View className="flex-1 justify-center gap-4 px-6">
                <Text className="text-center text-3xl font-bold text-ink dark:text-white">
                    Suma de dos números
                </Text>

                <TextField
                    label="Primer número"
                    keyboardType="numeric"
                    value={numero1}
                    onChangeText={setNumero1}
                />

                <TextField
                    label="Segundo número"
                    keyboardType="numeric"
                    value={numero2}
                    onChangeText={setNumero2}
                />

                <Button onPress={sumar}>Sumar</Button>

                <Text className="text-center text-2xl text-ink dark:text-white">
                    Resultado: {resultado}
                </Text>
            </View>
        </Screen>
    );
}
