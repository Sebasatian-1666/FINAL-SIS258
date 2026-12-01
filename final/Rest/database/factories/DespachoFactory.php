<?php

namespace Database\Factories;

use App\Models\Despacho;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends Factory<Despacho>
 */
class DespachoFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'placa' => fake()->unique(),
            'estacion' => fake(),
            'tipo_combustible' => fake(),
            'litros'=> Str::random(80),
            'monto'=> Str::random(500),
            'fecha' => now(),
            'hora' => now(),
        ];
    }
    
}
