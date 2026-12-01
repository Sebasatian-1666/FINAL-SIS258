<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Database\Factories\DespachoFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
#[Fillable(['placa', 'estacion', 'tipo_combustible', 'litros', 'monto',' fecha', 'hora'])]
class Despacho extends Model
{
    /** @use HasFactory<\Database\Factories\DespachoFactory> */
    use HasFactory;
   
}