import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AquaSenseFlow } from './aquasense-flow';

@Component({
  imports: [RouterLink, AquaSenseFlow],
  templateUrl: './aquasense.html',
})
export class AquaSense {}
