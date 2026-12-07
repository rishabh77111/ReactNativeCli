
import { View, FlatList, Text, StyleSheet } from 'react-native';
import React from 'react';

interface FlatListItem {
    id: number;
    title: string;
}

const data: FlatListItem[] = [
    { id: 1, title: 'Item1' },
    { id: 2, title: 'Item2' },
    { id: 3, title: 'Item3' },
    { id: 4, title: 'Item4' },
    { id: 5, title: 'Item5' },
    { id: 6, title: 'Item6' },
    { id: 7, title: 'Item7' },
    { id: 8, title: 'Item8' },
    { id: 9, title: 'Item9' },
    { id: 10, title: 'Item10' },
];

const FlatListScreen = () => {

    const renderItem = ({ item }: { item: FlatListItem }) => (
        <View style={styles.item}>
            <Text style={styles.title}>{item.title}</Text>
        </View>
    );

    return (
        <View style={styles.container}>
            <FlatList
                data={data}
                renderItem={renderItem}
                keyExtractor={item => item.id.toString()}
                contentContainerStyle={styles.list}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#1face4',
        paddingTop: 15,
    },
    list: {
        paddingHorizontal: 10,
    },
    item: {
        backgroundColor: '#f9c2ff',
        borderRadius: 5,
        borderWidth: 1,
        borderColor: '#000',
        padding: 20,
        marginBottom: 10,
    },
    title: {
        fontSize: 18,
        color:'#fff'
    },
});

export default FlatListScreen;
