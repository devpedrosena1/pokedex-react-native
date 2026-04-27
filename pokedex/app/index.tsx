import { useEffect, useState } from "react";
import { FlatList, ListRenderItemInfo, Text, TextInput, View } from "react-native";

type Pokemon = {
    name: string;
    url: string;
}
    
export default function Home() {

    const [pokemons, setPokemons] = useState<Pokemon[]>([]);
    const [search, setSearch] = useState("");
    
    const fetchPokemons = async () => {
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=9");
        const data = await response.json();
        setPokemons(data.results);
    }

    useEffect(() => {
        fetchPokemons();
    }, []);

    const pokemonsFiltered = pokemons.filter(
        (pokemon) => pokemon.name.toLocaleLowerCase().includes(search.toLocaleLowerCase()));


    const renderItem = (element: ListRenderItemInfo<Pokemon>) => {
        return <Text>{element.item.name}</Text>
    }

    return (
        <View style={{ padding: 20 }}>

            <TextInput 
                placeholder="Search"
                value={search}
                onChangeText={setSearch}
                style={{
                    borderWidth: 1,
                    borderColor: "gray",
                    padding: 8,
                    marginBottom: 16,
                }}
            />

            <FlatList
                data={pokemonsFiltered}
                renderItem={renderItem}
                keyExtractor={(item) => item.url}
            />
        </View>


        
    )

}