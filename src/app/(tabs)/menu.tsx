import { StyleSheet, Text, View } from "react-native";

import Row from "@/components/row";


const dog1 = require("@/assets/images/dog1.jpg");
const dog2 = require("@/assets/images/dog2.jpg");


export default function Menu() {
    return (
        <View style={styles.container}>
            <Text>My Favorite Dogs</Text>

            <Row title={"Sir Bigglesworth"}
                image={dog1}
                rating={6}>
            </Row>
            <Row title={"Chompers"}
                image={dog2}
                rating={8}>
            </Row>

        </View>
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
