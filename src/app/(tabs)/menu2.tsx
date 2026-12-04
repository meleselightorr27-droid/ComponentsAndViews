import { ScrollView, StyleSheet, Text, View } from "react-native";

import Row from "@/components/row";


const dogs = [ 
    {title: 'Fido', image: require("@/assets/images/dog1.jpg"), rating: 9},
    {title: 'Chomper', image: require("@/assets/images/dog2.jpg"), rating: 6},
    {title: 'Mopsie', image: require("@/assets/images/dog3.jpg"), rating: 12},
    {title: 'Noodle', image: require("@/assets/images/dog4.jpg"), rating: 8},
    ]



export default function Menu() {
    return (
        <ScrollView>
        <View style={styles.container}>
            <Text>My Favorite Dogs</Text>
        { dogs.map((dog)=>(
            <Row 
               key = {dog.title}
               title = {dog.title}
               image = {dog.image}
               rating = {dog.rating}>
               </Row>


        ))}
        </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        padding: 10,
    },
});
