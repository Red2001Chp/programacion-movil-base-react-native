import { useState } from 'react';
import { View } from 'react-native';

import { Screen } from '@/layout/common/screen';
import { Button } from '@/ui/common/button';
import { Text } from '@/ui/common/text';
import { TextField } from '@/ui/common/text-field';

export default function AreaScreen() {
    const [base, setBase] = useState('');
    const [altura, setAltura] = useState('');
    const [area, setArea] = useState<number | null>(null);

    function calcularArea() {
        if (base.trim() === '' || altura.trim() === '') {
            setArea(null);
            return;
        }
        setArea(Number(base) * Number(altura));
    }

    return (
        <Screen>
            <View className="flex-1 justify-center gap-4 px-6">
                <Text className="text-center text-3xl font-bold text-ink dark:text-white">
                    Area de un Rectangulo
                </Text>

                <TextField
                    label="Base"
                    keyboardType="numeric"
                    value={base}
                    onChangeText={setBase}
                />

                <TextField
                    label="Altura"
                    keyboardType="numeric"
                    value={altura}
                    onChangeText={setAltura}
                />

                <Button onPress={calcularArea}>Calcular area</Button>

                {area !== null && (
                    <Text className="text-center text-2xl text-ink dark:text-white">
                        El area es: {area}.
                    </Text>
                )}
            </View>
        </Screen>
    );
}
